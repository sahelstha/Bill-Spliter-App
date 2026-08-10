from rest_framework import serializers
from users.models import CustomUser as User

class UserRegistrationSerializer(serializers.ModelSerializer):
    password2 = serializers.CharField(style={"input_type": "password"}, write_only=True)

    class Meta:
        model=User
        fields = [ "first_name", "last_name", "email", "password", "password2"]
        extra_kwargs={
            "password":{"write_only": True}
        }

    def validate(self, attrs):
        password = attrs.get('password')
        password2 = attrs.get('password2')

        if password != password2: 
            raise serializers.ValidationError("The password and confirm password doesn't match")
        return attrs

    def create(self, validated_data):
        validated_data.pop("password2")
        return User.objects.create_user(**validated_data)

class UserLoginSerializer(serializers.Serializer):
    email = serializers.EmailField()
    password = serializers.CharField()

class UserProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["id", "first_name", "last_name", "email", "profile_picture"]
        read_only_fields = ["id", "email"]

class UserChangePasswordSerializer(serializers.Serializer):
    current_password = serializers.CharField( style={"input_type": "password"}, write_only = True)
    password = serializers.CharField(max_length=255, style={"input_type": "password"}, write_only = True)
    password2 = serializers.CharField(max_length=255, style={"input_type": "password"}, write_only = True)

    def validate(self, attrs):
        current_password = attrs.get("current_password")
        password = attrs.get("password")
        password2 = attrs.get("password2")
        user = self.context.get("user")

        if not user.check_password(current_password):
            raise serializers.ValidationError("Current password does not match")

        if password != password2:
            raise serializers.ValidationError("The password and confirm password doesn't match") 

        return attrs

    def save(self, **kwargs):
        user = self.context.get("user")
        user.set_password(self.validated_data["password"])
        user.save()
        return user