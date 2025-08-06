from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.shortcuts import get_object_or_404
from .models import ProfilePicture, Experience, Education
from .serializers import ProfilePictureSerializer, ExperienceSerializer, EducationSerializer


class ProfilePictureListCreateView(APIView):
    """
    Handle GET (list all) and POST (create or overwrite) profile picture.
    """

    def get(self, request):
        pictures = ProfilePicture.objects.all()
        serializer = ProfilePictureSerializer(pictures, many=True)
        return Response(serializer.data)

    def post(self, request):
        try:
            # Deactivate all existing pictures
            ProfilePicture.objects.update(is_active=False)

            # Create new and make it active
            serializer = ProfilePictureSerializer(data=request.data)
            if serializer.is_valid():
                serializer.save(is_active=True)
                return Response(serializer.data, status=status.HTTP_201_CREATED)
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

        except Exception as e:
            return Response({'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


class ActiveProfilePictureView(APIView):
    """
    GET: Return the currently active profile picture.
    """
    def get(self, request):
        active_picture = ProfilePicture.objects.filter(is_active=True).first()
        if active_picture:
            serializer = ProfilePictureSerializer(active_picture)
            return Response(serializer.data)
        return Response({'message': 'No active profile picture found'}, status=status.HTTP_404_NOT_FOUND)


class SetActiveProfilePictureView(APIView):
    """
    POST: Set a specific profile picture (by ID) as active.
    """
    def post(self, request, pk):
        profile_picture = get_object_or_404(ProfilePicture, pk=pk)

        # Deactivate all others
        ProfilePicture.objects.update(is_active=False)

        # Activate this one
        profile_picture.is_active = True
        profile_picture.save()

        serializer = ProfilePictureSerializer(profile_picture)
        return Response(serializer.data)

class ExperienceListCreateView(APIView):
    def get(self, request):
        limit = request.query_params.get('limit')  # get ?limit=5

        # Get all experiences ordered by created_at descending (latest first)
        queryset = Experience.objects.all().order_by('-created_at')

        if limit is not None:
            try:
                limit = int(limit)
                if limit > 0:
                    queryset = queryset[:limit]
            except ValueError:
                # If limit is invalid, ignore it and return all data
                pass

        serializer = ExperienceSerializer(queryset, many=True)
        return Response({
            "success": True,
            "experiences": serializer.data
        }, status=status.HTTP_200_OK)

    def post(self, request):
        serializer = ExperienceSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response({
                "success": True,
                "experience": serializer.data
            }, status=status.HTTP_201_CREATED)
        return Response({
            "success": False,
            "errors": serializer.errors
        }, status=status.HTTP_400_BAD_REQUEST)

class ExperienceDetailView(APIView):
    def get(self, request, pk):
        experience = get_object_or_404(Experience, pk=pk)
        serializer = ExperienceSerializer(experience)
        return Response({
            "success": True,
            "experience": serializer.data
        })

    def put(self, request, pk):
        experience = get_object_or_404(Experience, pk=pk)
        serializer = ExperienceSerializer(experience, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response({
                "success": True,
                "experience": serializer.data
            })
        return Response({
            "success": False,
            "errors": serializer.errors
        }, status=status.HTTP_400_BAD_REQUEST)

    def patch(self, request, pk):
        experience = get_object_or_404(Experience, pk=pk)
        serializer = ExperienceSerializer(experience, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response({
                "success": True,
                "experience": serializer.data
            })
        return Response({
            "success": False,
            "errors": serializer.errors
        }, status=status.HTTP_400_BAD_REQUEST)

    def delete(self, request, pk):
        experience = get_object_or_404(Experience, pk=pk)
        experience.delete()
        return Response({
            "success": True,
            "message": "Experience deleted successfully"
        }, status=status.HTTP_204_NO_CONTENT)
    
class EducationListCreateView(APIView):
    def get(self, request):
        limit = request.query_params.get('limit')
        queryset = Education.objects.all().order_by('-created_at')

        if limit is not None:
            try:
                limit = int(limit)
                if limit > 0:
                    queryset = queryset[:limit]
            except ValueError:
                pass

        serializer = EducationSerializer(queryset, many=True)
        return Response({
            "success": True,
            "education": serializer.data
        }, status=status.HTTP_200_OK)

    def post(self, request):
        serializer = EducationSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response({
                "success": True,
                "education": serializer.data
            }, status=status.HTTP_201_CREATED)
        return Response({
            "success": False,
            "errors": serializer.errors
        }, status=status.HTTP_400_BAD_REQUEST)


class EducationDetailView(APIView):
    def get(self, request, pk):
        education = get_object_or_404(Education, pk=pk)
        serializer = EducationSerializer(education)
        return Response({
            "success": True,
            "education": serializer.data
        })

    def put(self, request, pk):
        education = get_object_or_404(Education, pk=pk)
        serializer = EducationSerializer(education, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response({
                "success": True,
                "education": serializer.data
            })
        return Response({
            "success": False,
            "errors": serializer.errors
        }, status=status.HTTP_400_BAD_REQUEST)

    def patch(self, request, pk):
        education = get_object_or_404(Education, pk=pk)
        serializer = EducationSerializer(education, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response({
                "success": True,
                "education": serializer.data
            })
        return Response({
            "success": False,
            "errors": serializer.errors
        }, status=status.HTTP_400_BAD_REQUEST)

    def delete(self, request, pk):
        education = get_object_or_404(Education, pk=pk)
        education.delete()
        return Response({
            "success": True,
            "message": "Education record deleted successfully"
        }, status=status.HTTP_204_NO_CONTENT)