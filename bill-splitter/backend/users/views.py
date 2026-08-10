from rest_framework.views import APIView
from .serializer import UserRegistrationSerializer, UserLoginSerializer, UserProfileSerializer, UserChangePasswordSerializer
from rest_framework.response import Response
from rest_framework import status
from django.contrib.auth import authenticate
from rest_framework.generics import RetrieveAPIView

from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework.permissions import IsAuthenticated, AllowAny
from django.conf import settings
from rest_framework.exceptions import AuthenticationFailed
from .models import CustomUser

def get_tokens_for_user(user):
    refresh = RefreshToken.for_user(user)

    return {
        'refresh': str(refresh),
        'access': str(refresh.access_token),
    }

class UserRegistrationView(APIView):
    def post(self, request):
        serializer = UserRegistrationSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        user = serializer.save()
        token = get_tokens_for_user(user)

        response = Response({"message": "User Registred Successfully"}, status=status.HTTP_201_CREATED)

        response.set_cookie(
            key='access_token',
            value=token.get('access'),
            httponly=True,
            secure=not settings.DEBUG,
            samesite='Lax',
            max_age=60*15,
        )

        response.set_cookie(
            key='refresh_token',
            value=token.get('refresh'),
            httponly=True,
            secure=not settings.DEBUG,
            samesite='Lax',
            max_age=60*60*24*7,
        )

        return response

class UserLoginView(APIView):
    permission_classes = [AllowAny]
    def post(self , request, format=None):
        serializer = UserLoginSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        email = serializer.validated_data.get("email")
        password = serializer.validated_data.get("password")

        user = authenticate(request, email=email, password=password)
        if user is None:
            return Response( {"error": "Invalid credentials"}, status=status.HTTP_401_UNAUTHORIZED, )

        token = get_tokens_for_user(user)

        response = Response({ "message": "Login Successfully"}, status=status.HTTP_200_OK)

        response.set_cookie(
            key='access_token',
            value=token.get('access'),
            httponly=True,
            secure=not settings.DEBUG,
            samesite='Lax',
            max_age=60*15,
        )

        response.set_cookie(
            key='refresh_token',
            value=token.get('refresh'),
            httponly=True,
            secure=not settings.DEBUG,
            samesite='Lax',
            max_age=60*60*24*7,
        )

        return response


class UserProfileView(APIView):
    permission_classes = [IsAuthenticated]
    def get(self, request, format=None):
        serializer = UserProfileSerializer(request.user)
        return Response(serializer.data, status=status.HTTP_200_OK)

    def patch(self, request, format=None):
        serializer = UserProfileSerializer(request.user, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data, status=status.HTTP_200_OK)

class UserChangePasswordView(APIView):
    permission_classes = [IsAuthenticated]
    def post(self, request, format=None):
        serializer = UserChangePasswordSerializer(data=request.data, context={"user": request.user})
        serializer.is_valid(raise_exception=True)
        serializer.save()

        return Response({"message": "Password Change Successfully!"}, status=status.HTTP_200_OK)


class RefreshTokenView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        refresh_token = request.COOKIES.get('refresh_token')
        if not refresh_token:
            raise AuthenticationFailed("No refresh token provided")

        try:
            refresh = RefreshToken(refresh_token)
            new_access = str(refresh.access_token)
        except Exception:
            raise AuthenticationFailed("Invalid or token expired!")

        response = Response({"message": "Token is refreshed"}, status=status.HTTP_200_OK)

        response.set_cookie(
            key='access_token',
            value=new_access,
            httponly=True,
            secure=not settings.DEBUG,
            samesite='Lax',
            max_age=60 * 15
        )

        return response


class LogoutView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        response = Response({"message": "Logout successfully!"}, status=status.HTTP_200_OK)
        response.delete_cookie('access_token')
        response.delete_cookie('refresh_token')

        return response

class UserLookupView(RetrieveAPIView):
    serializer_class = UserProfileSerializer
    permission_classes = [IsAuthenticated]
    lookup_field = 'email'
    queryset = CustomUser.objects.all()