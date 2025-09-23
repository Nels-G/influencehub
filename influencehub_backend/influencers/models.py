# influencers/models.py
from django.db import models
from django.core.validators import MinValueValidator, MaxValueValidator

class Influencer(models.Model):
    # Étape 1: Informations personnelles
    first_name = models.CharField(max_length=50)
    last_name = models.CharField(max_length=50)
    email = models.EmailField(unique=True)
    phone = models.CharField(max_length=20)
    
    # Étape 2: Localisation & Profil
    country = models.CharField(max_length=100)
    city = models.CharField(max_length=100)
    
    AGE_RANGES = [
        ('18-25', '18-25 ans'),
        ('26-30', '26-30 ans'),
        ('31-35', '31-35 ans'),
        ('36-40', '36-40 ans'),
        ('41-45', '41-45 ans'),
        ('46-50', '46-50 ans'),
        ('50+', '50+ ans'),
    ]
    age_range = models.CharField(max_length=5, choices=AGE_RANGES)
    
    LANGUAGES = [
        ('fr', 'Français'),
        ('en', 'Anglais'),
        ('es', 'Espagnol'),
        ('de', 'Allemand'),
        ('it', 'Italien'),
        ('ewe', 'Ewe'),
        ('yo', 'Yoruba'),
        ('fon', 'Fon'),
    ]
    main_language = models.JSONField()  # Pour stocker plusieurs langues
    
    description = models.TextField(max_length=500)
    website = models.URLField(blank=True, null=True)
    
    # Étape 4: Thématiques
    NICHE_CHOICES = [
        ('Mode', 'Mode'),
        ('Tech', 'Tech'),
        ('Voyage', 'Voyage'),
        ('Fitness', 'Fitness'),
        ('Business', 'Business'),
        ('Beauté', 'Beauté'),
        ('Gaming', 'Gaming'),
        ('Food', 'Food'),
        ('Lifestyle', 'Lifestyle'),
        ('Art', 'Art'),
        ('Musique', 'Musique'),
        ('Sport', 'Sport'),
        ('Éducation', 'Éducation'),
        ('Finance', 'Finance'),
        ('Santé', 'Santé'),
        ('Automobile', 'Automobile'),
    ]
    niches = models.JSONField()  # Pour stocker plusieurs niches
    
    # Métadonnées
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    is_approved = models.BooleanField(default=False)
    
    def __str__(self):
        return f"{self.first_name} {self.last_name} ({self.email})"

class SocialNetwork(models.Model):
    influencer = models.ForeignKey(Influencer, on_delete=models.CASCADE, related_name='social_networks')
    
    PLATFORM_CHOICES = [
        ('Instagram', 'Instagram'),
        ('TikTok', 'TikTok'),
        ('YouTube', 'YouTube'),
        ('Twitter/X', 'Twitter/X'),
        ('LinkedIn', 'LinkedIn'),
        ('Twitch', 'Twitch'),
        ('Pinterest', 'Pinterest'),
        ('Facebook', 'Facebook'),
    ]
    platform = models.CharField(max_length=20, choices=PLATFORM_CHOICES)
    handle = models.CharField(max_length=100)
    followers = models.BigIntegerField(validators=[MinValueValidator(0)])
    engagement = models.FloatField(
        validators=[MinValueValidator(0), MaxValueValidator(100)],
        blank=True,
        null=True
    )
    
    class Meta:
        unique_together = ['influencer', 'platform']
    
    def __str__(self):
        return f"{self.platform}: {self.handle}"