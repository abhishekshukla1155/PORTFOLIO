from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView
from django.core.mail import send_mail
from django.conf import settings
from .serializers import ContactSerializer
import logging

logger = logging.getLogger(__name__)

class ContactAPIView(APIView):
    def post(self, request, *args, **kwargs):
        serializer = ContactSerializer(data=request.data)
        if serializer.is_valid():
            contact = serializer.save()
            
            name = contact.name
            email = contact.email
            message = contact.message
            
            # 1. Send email to site owner
            try:
                send_mail(
                    subject="New Contact Message from Portfolio",
                    message=f"Name: {name}\nEmail: {email}\nMessage: {message}",
                    from_email=settings.EMAIL_HOST_USER,
                    recipient_list=[settings.EMAIL_HOST_USER or 'admin@example.com'], # fallback if not set
                    fail_silently=False,
                )
            except Exception as e:
                logger.error(f"Failed to send email to owner: {e}")

            # 2. Send auto-reply to user
            try:
                send_mail(
                    subject="Thank You for Contacting Me",
                    message=f"Hi {name}, thank you for reaching out. I have received your message and will get back to you soon.",
                    from_email=settings.EMAIL_HOST_USER,
                    recipient_list=[email],
                    fail_silently=True,
                )
            except Exception as e:
                logger.error(f"Failed to send auto-reply to user: {e}")

            return Response({"message": "Message sent successfully!"}, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
