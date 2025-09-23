# influencers/serializers.py
from rest_framework import serializers
from .models import Influencer, SocialNetwork

class SocialNetworkSerializer(serializers.ModelSerializer):
    class Meta:
        model = SocialNetwork
        fields = ['platform', 'handle', 'followers', 'engagement']

class InfluencerListSerializer(serializers.ModelSerializer):
    """
    Sérialiseur optimisé pour la liste des influenceurs
    Inclut moins de détails pour améliorer les performances
    """
    social_networks = SocialNetworkSerializer(many=True, read_only=True)
    
    class Meta:
        model = Influencer
        fields = [
            'id',
            'first_name', 
            'last_name', 
            'email',
            'country', 
            'city',
            'age_range',
            'main_language',
            'description',
            'niches',
            'social_networks',
            'created_at',
            'is_approved'
        ]

class InfluencerSerializer(serializers.ModelSerializer):
    """
    Sérialiseur complet pour les détails et la création
    """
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
            'updated_at',
            'is_approved'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at', 'is_approved']
    
    def create(self, validated_data):
        social_networks_data = validated_data.pop('social_networks')
        influencer = Influencer.objects.create(**validated_data)
        
        for social_data in social_networks_data:
            SocialNetwork.objects.create(influencer=influencer, **social_data)
        
        return influencer
    
    def validate_email(self, value):
        # Pour les mises à jour, exclure l'instance actuelle
        queryset = Influencer.objects.filter(email=value)
        if self.instance:
            queryset = queryset.exclude(pk=self.instance.pk)
        
        if queryset.exists():
            raise serializers.ValidationError("Un influenceur avec cet email existe déjà.")
        return value