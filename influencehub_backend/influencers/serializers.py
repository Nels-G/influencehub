# influencers/serializers.py
from rest_framework import serializers
from .models import Influencer, SocialNetwork

class SocialNetworkSerializer(serializers.ModelSerializer):
    class Meta:
        model = SocialNetwork
        fields = ['platform', 'handle', 'followers', 'engagement']

class InfluencerSerializer(serializers.ModelSerializer):
    social_networks = SocialNetworkSerializer(many=True)
    
    class Meta:
        model = Influencer
        fields = [
            'id',
            'first_name', 
            'last_name', 
            'email', 
            'phone',
            'country', 
            'city',
            'age_range',
            'main_language',
            'description',
            'website',
            'niches',
            'social_networks',
            'created_at',
            'is_approved'
        ]
        read_only_fields = ['id', 'created_at', 'is_approved']
    
    def create(self, validated_data):
        social_networks_data = validated_data.pop('social_networks')
        influencer = Influencer.objects.create(**validated_data)
        
        for social_data in social_networks_data:
            SocialNetwork.objects.create(influencer=influencer, **social_data)
        
        return influencer
    
    def validate_email(self, value):
        if Influencer.objects.filter(email=value).exists():
            raise serializers.ValidationError("Un influenceur avec cet email existe déjà.")
        return value