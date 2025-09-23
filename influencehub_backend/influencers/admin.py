from django.contrib import admin
from .models import Influencer, SocialNetwork

@admin.register(Influencer)
class InfluencerAdmin(admin.ModelAdmin):
    list_display = ['first_name', 'last_name', 'email', 'country', 'is_approved']
    list_filter = ['is_approved', 'country', 'age_range']
    search_fields = ['first_name', 'last_name', 'email']

@admin.register(SocialNetwork)
class SocialNetworkAdmin(admin.ModelAdmin):
    list_display = ['influencer', 'platform', 'handle', 'followers']
    list_filter = ['platform']