# influencers/views.py
from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.decorators import api_view
from django.core.mail import send_mail
from django.conf import settings
from django.contrib.auth.models import User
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
            pass

# NOUVELLE VUE : Liste des influenceurs
class InfluencerListView(generics.ListAPIView):
    """
    Vue pour récupérer la liste de tous les influenceurs
    """
    queryset = Influencer.objects.prefetch_related('social_networks').all().order_by('-created_at')
    serializer_class = InfluencerSerializer
    
    def get_queryset(self):
        """
        Optionnellement, filtrer les résultats selon certains paramètres
        """
        queryset = Influencer.objects.all().order_by('-created_at')
        
        # Paramètres optionnels de filtrage
        is_approved = self.request.query_params.get('is_approved', None)
        country = self.request.query_params.get('country', None)
        
        if is_approved is not None:
            if is_approved.lower() == 'true':
                queryset = queryset.filter(is_approved=True)
            elif is_approved.lower() == 'false':
                queryset = queryset.filter(is_approved=False)
        
        if country is not None:
            queryset = queryset.filter(country__icontains=country)
            
        return queryset

# NOUVELLE VUE : Détail d'un influenceur
class InfluencerDetailView(generics.RetrieveAPIView):
    """
    Vue pour récupérer les détails d'un influenceur spécifique
    """
    queryset = Influencer.objects.all()
    serializer_class = InfluencerSerializer

@api_view(['GET'])
def influencer_stats(request):
    """Endpoint pour les statistiques des influenceurs et utilisateurs"""
    try:
        # Compter les influenceurs
        total_influencers = Influencer.objects.count()
        approved_influencers = Influencer.objects.filter(is_approved=True).count()
        
        total_users = User.objects.count()
        
        # Calcul taux d'approbation
        approval_rate = approved_influencers / total_influencers * 100 if total_influencers > 0 else 0
        
        return Response({
            'total_influencers': total_influencers,
            'total_users': total_users,
            'approved_influencers': approved_influencers,
            'approval_rate': round(approval_rate, 2),
            'total_contracts': 0  # le modèle Contract
        }, status=status.HTTP_200_OK)
        
    except Exception as e:
        return Response({
            'error': 'Erreur lors de la récupération des statistiques',
            'detail': str(e)
        }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)