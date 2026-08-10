from rest_framework import serializers
from .models import Expense, ExpenseSplit
from decimal import Decimal
from django.db import transaction
from groups.models import GroupMembers

class ExpenseSplitSerializer(serializers.ModelSerializer):
    class Meta:
        model = ExpenseSplit
        fields = ["id", "user", "amount_owed"]

class ExpenseCreateSerializer(serializers.ModelSerializer):
    # this is list of the members whose expense splite between which will save in the ExpenseSplit
    splits_list = serializers.ListField(child=serializers.DictField(), write_only=True, required=False)
    splits = ExpenseSplitSerializer(many=True, read_only=True) # This has relation with Expense which show the data read only
    created_by = serializers.PrimaryKeyRelatedField(read_only=True)

    class Meta:
        model=Expense
        fields = ["id", "group", "description", "amount", "category", "paid_by", "split_type", "created_by", "splits", "splits_list", "created_at", "updated_at"]
        read_only_fields = ["id", "created_by", "created_at"]

    # Here we do the validation before creating an object so no need to validate there and catch errors here
    def validate(self, attrs):
        split_type = attrs.get("split_type")
        amount = attrs.get("amount")
        splits = attrs.get("splits_list")
        group = attrs.get("group", self.instance.group if self.instance else None)
        paid_by = attrs.get("paid_by", self.instance.paid_by if self.instance else None)

        if ("amount" in attrs or "split_type" in attrs) and splits is None and self.instance is not None:
            raise serializers.ValidationError("Changing amount or split type requires to update the split list or member!!!")

        # Here this checks if its is an put/patch req then it have instance so it returns the data and fail for new data with no split
        if splits is None and self.instance is not None:
            return attrs

        if not splits:
            raise serializers.ValidationError("Atleast one split entry is required")

        if not GroupMembers.objects.filter(group=group, user=paid_by).exists():
            raise serializers.ValidationError(f"Payer {paid_by} is not a member of this group. Payer must be in the same group")

        for split in splits:
            user_id = split.get("user_id")

            if user_id is None:
                raise serializers.ValidationError("Each split entry must include a user_id")

            if not GroupMembers.objects.filter(group=group, user=user_id).exists():
                raise serializers.ValidationError(f"User {user_id} is not a member of this group")
            
        if split_type == "equal":
            for s in splits:
                if "user_id" not in s:
                    raise serializers.ValidationError("Each split need a user for equal split")

        elif split_type == "exact":
            total = sum(Decimal(str(s.get("amount", 0))) for s in splits)
            if abs(total - amount) > Decimal("0.01"):
                raise serializers.ValidationError(f"Split amounts must sum to the total. Got {total}, expected {amount}")

        elif split_type == "percentage":
            total = sum(Decimal(str(s.get("percentage", 0))) for s in splits)
            if abs(total - Decimal("100")) > Decimal("0.01"):
                raise serializers.ValidationError(f"Percentage must sum to the 100. Got {total}")

        else:
            raise serializers.ValidationError("Invalid split type")

        return attrs

    def create(self, validated_data):
        ##### HERE SCHEMA DOESNT HAVE THIS SPLIT FIELD SO WE POP IT TO PREVENT ERROR AND WE CAN USE THIS LIST IN THE EXPENSE SPLIT TABLE 
        split_data = validated_data.pop("splits_list") 

        split_type = validated_data.get("split_type")
        amount = validated_data.get("amount")

        with transaction.atomic():
            expense = Expense.objects.create(**validated_data)

            if split_type == "equal":
                num_people = len(split_data)
                share = (amount/num_people).quantize(Decimal("0.01"))
                total_allocated = Decimal("0.00")

                for i, split in enumerate(split_data):
                ####### here last person get the remaing owed amount cause for eg. 100 is divided in 3 themn 33.33 in 3 times which will 99.99 and 0.01 is remain that is not good so last one get the 33.34 
                    if i == num_people-1:
                        amount_owe = amount - total_allocated
                    else:
                        amount_owe = share
                        total_allocated += share

                    ExpenseSplit.objects.create(expense=expense, user_id=split.get("user_id"), amount_owed=amount_owe)

            elif split_type == "exact":
                for split in split_data:
                    amount_owe = Decimal(str(split.get("amount")))
                    ExpenseSplit.objects.create(expense=expense, user_id=split.get("user_id"), amount_owed=amount_owe)

            elif split_type == "percentage":
                for split in split_data:
                    per_in_deci = Decimal(str(split.get("percentage")))
                    amount_owe = (amount * per_in_deci / Decimal("100")).quantize(Decimal("0.01"))
                    ExpenseSplit.objects.create(expense=expense, user_id=split.get("user_id"), amount_owed=amount_owe)

        return expense

    def update(self, instance, validated_data):
        split_data = validated_data.pop("splits_list", None) # here none because use may send the split i.e. for equal split
        split_type = validated_data.get("split_type", instance.split_type)
        amount = validated_data.get("amount", instance.amount)

        with transaction.atomic():
            for exp_attr, value in validated_data.items():
                setattr(instance, exp_attr, value)
            instance.save()

            if split_data is not None: # This run when user send split member
                ExpenseSplit.objects.filter(expense = instance).delete() # This will delete all the split connect and built new

                if split_type == "equal":
                    num_people = len(split_data)
                    if num_people > 0:
                        share = (amount/num_people).quantize(Decimal("0.01"))
                        total_allocated = Decimal("0.00")

                        for i, split in enumerate(split_data):
                        
                            if i == num_people-1:
                                amount_owe = amount - total_allocated
                            else:
                                amount_owe = share
                                total_allocated += share

                            ExpenseSplit.objects.create(expense=instance, user_id=split.get("user_id"), amount_owed=amount_owe)

                elif split_type == "exact":
                    for split in split_data:
                        amount_owe = Decimal(str(split.get("amount")))
                        ExpenseSplit.objects.create(expense=instance, user_id=split.get("user_id"), amount_owed=amount_owe)

                elif split_type == "percentage":
                    for split in split_data:
                        per_in_deci = Decimal(str(split.get("percentage")))
                        amount_owe = (amount * per_in_deci / Decimal("100")).quantize(Decimal("0.01"))
                        ExpenseSplit.objects.create(expense=instance, user_id=split.get("user_id"), amount_owed=amount_owe)

            return instance


