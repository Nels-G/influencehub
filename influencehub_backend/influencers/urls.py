# influencers/urls.py
from django.urls import path
from .views import (
    InfluencerCreateView, 
    InfluencerListView, 
    InfluencerDetailView,
    influencer_stats
)

urlpatterns = [
    path('influencers/', InfluencerListView.as_view(), name='influencer-list'),  # GET - Liste tous les influenceurs
    path('influencers/create/', InfluencerCreateView.as_view(), name='influencer-create'),  # POST - Créer un nouvel influenceur
    path('influencers/<int:pk>/', InfluencerDetailView.as_view(), name='influencer-detail'),  # GET - Détail d'un influenceur
    path('stats/', influencer_stats, name='influencer-stats'),  # GET - Statistiques
]