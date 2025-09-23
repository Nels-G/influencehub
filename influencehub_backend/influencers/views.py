# influencers/views.py
from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.decorators import api_view
from django.core.mail import send_mail
from django.conf import settings
from .models import Influencer
from .serializers import InfluencerSerializer

class InfluencerCreateView(generics.CreateAPIView):
    queryset = Influencer.objects.all()
    serializer_class = InfluencerSerializer
    
    def perform_create(self, serializer):
        influencer = serializer.save()
        
        # Envoyer un email de confirmation (optionnel)
        try:
            send_mail(
                subject='Confirmation de votre inscription - InfluenceHub',
                message=f'''
                Bonjour {influencer.first_name},
                
                Merci d'avoir soumis votre profil sur InfluenceHub !
                Nous allons examiner votre demande et vous recontacterons très rapidement.
                
                Cordialement,
                L'équipe InfluenceHub
                ''',
                from_email=settings.DEFAULT_FROM_EMAIL,
                recipient_list=[influencer.email],
                fail_silently=True,
            )
        except:
            pass  # Ne pas bloquer la création si l'envoi d'email échoue

@api_view(['GET'])
def influencer_stats(request):
    """Endpoint pour les statistiques (optionnel)"""
    total_influencers = Influencer.objects.count()
    approved_influencers = Influencer.objects.filter(is_approved=True).count()
    
    return Response({
        'total_influencers': total_influencers,
        'approved_influencers': approved_influencers,
        'approval_rate': approved_influencers / total_influencers * 100 if total_influencers > 0 else 0
    })