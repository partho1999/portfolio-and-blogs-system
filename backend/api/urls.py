from django.urls import path
from .views import (
    ProfilePictureListCreateView,
    ActiveProfilePictureView,
    SetActiveProfilePictureView,
    ExperienceListCreateView,
    ExperienceDetailView,
    EducationListCreateView,
    EducationDetailView
)

urlpatterns = [
    path('profile-pictures/', ProfilePictureListCreateView.as_view(), name='profile-picture-list-create'),
    path('profile-pictures/active/', ActiveProfilePictureView.as_view(), name='active-profile-picture'),
    path('profile-pictures/<int:pk>/set-active/', SetActiveProfilePictureView.as_view(), name='set-active-profile-picture'),
    path('experiences/', ExperienceListCreateView.as_view(), name='experience-list-create'),
    path('experiences/<int:pk>/', ExperienceDetailView.as_view(), name='experience-detail'),
    path('education/', EducationListCreateView.as_view(), name='education-list-create'),
    path('education/<int:pk>/', EducationDetailView.as_view(), name='education-detail'),
]