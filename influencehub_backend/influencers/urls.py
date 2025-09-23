from django.urls import path
from .views import InfluencerCreateView, influencer_stats  # Import correct

urlpatterns = [
    path('influencers/', InfluencerCreateView.as_view(), name='influencer-create'),  # Vue basée sur classe
    path('stats/', influencer_stats, name='influencer-stats'),
]