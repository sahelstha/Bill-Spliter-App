from rest_framework import serializers
from .models import Settlement
from decimal import Decimal
from groups.models import GroupMembers
from balances.services import calculate_net_balance

class SettlementSerializer(serializers.ModelSerializer):
    class Meta:
        model=Settlement
        fields=["id","group", "paid_by", "paid_to", "amount", "settled_at"]
        read_only_fields = ["id", "paid_by", "settled_at"]

    def validate(self, attrs):
        payer = self.context["request"].user
        receiver = attrs.get("paid_to")
        group = attrs.get("group")
        amount = attrs.get("amount")

        if payer == receiver:
            raise serializers.ValidationError("The payer and receiver cannot be the same person!")

        if amount <= Decimal("0.00"):
            raise serializers.ValidationError("Settlement amount must be greater than 0.00!")

        if not GroupMembers.objects.filter(group=group, user=payer).exists():
            raise serializers.ValidationError(f"Payer is not the member of {group} group!")

        if not GroupMembers.objects.filter(group=group, user=receiver).exists():
            raise serializers.ValidationError(f"receiver is not the member of {group} group!")

        # Here calculate the payer net balance to check that if he give the money more than what he owes
        payer_balance = calculate_net_balance(user=payer, group=group)
        if payer_balance >= 0:
            raise serializers.ValidationError("You doesnt owe anything from this group")

        if amount > abs(payer_balance):
            raise serializers.ValidationError(f"Amount exceed your total owes balance is {payer_balance}")

        return attrs