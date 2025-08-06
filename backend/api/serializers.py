from rest_framework import serializers
from .models import ProfilePicture, Experience, Education


class ProfilePictureSerializer(serializers.ModelSerializer):
    """Serializer for ProfilePicture model"""
    
    image_url = serializers.ReadOnlyField()
    
    class Meta:
        model = ProfilePicture
        fields = [
            'id', 
            'title', 
            'description', 
            'image', 
            'image_url',
            'is_active', 
            'created_at', 
            'updated_at'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at'] 

class ExperienceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Experience
        fields = '__all__'

class EducationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Education
        fields = '__all__'