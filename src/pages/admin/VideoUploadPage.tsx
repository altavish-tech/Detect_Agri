import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  TextField,
  Button,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
  Chip,
  LinearProgress,
  Alert,
  Stack,
  IconButton,
  Paper,
  Divider
} from '@mui/material';
import {
  CloudUpload as UploadIcon,
  VideoLibrary as VideoIcon,
  Image as ImageIcon,
  Add as AddIcon,
  Delete as DeleteIcon,
  Check as CheckIcon,
  ArrowBack as BackIcon
} from '@mui/icons-material';

interface VideoCategory {
  id: number;
  category_name: string;
  category_slug: string;
}

export const VideoUploadPage: React.FC = () => {
  const navigate = useNavigate();

  // Form State
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [thumbnailFile, setThumbnailFile] = useState<File | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [shortDescription, setShortDescription] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [cropName, setCropName] = useState('');
  const [diseasePestName, setDiseasePestName] = useState('');
  const [videoType, setVideoType] = useState('');
  const [difficultyLevel, setDifficultyLevel] = useState('Beginner');
  const [language, setLanguage] = useState('en');
  const [duration, setDuration] = useState('');
  const [learningObjectives, setLearningObjectives] = useState<string[]>(['']);
  const [tags, setTags] = useState<string[]>([]);
  const [currentTag, setCurrentTag] = useState('');

  // UI State
  const [categories, setCategories] = useState<VideoCategory[]>([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  // Preview URLs
  const [videoPreview, setVideoPreview] = useState<string | null>(null);
  const [thumbnailPreview, setThumbnailPreview] = useState<string | null>(null);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const res = await fetch('/api/videos/categories');
      const data = await res.json();
      if (data.success) {
        setCategories(data.categories);
      }
    } catch (err) {
      console.error('Error fetching categories:', err);
    }
  };

  const handleVideoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];

      // Validate file size (500MB max)
      if (file.size > 500 * 1024 * 1024) {
        setError('Video file size must be less than 500MB');
        return;
      }

      // Validate file type
      if (!file.type.startsWith('video/')) {
        setError('Please select a valid video file');
        return;
      }

      setVideoFile(file);
      setVideoPreview(URL.createObjectURL(file));
      setError(null);

      // Auto-detect duration
      const video = document.createElement('video');
      video.preload = 'metadata';
      video.onloadedmetadata = () => {
        window.URL.revokeObjectURL(video.src);
        setDuration(Math.floor(video.duration).toString());
      };
      video.src = URL.createObjectURL(file);
    }
  };

  const handleThumbnailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];

      // Validate file type
      if (!file.type.startsWith('image/')) {
        setError('Please select a valid image file');
        return;
      }

      setThumbnailFile(file);
      setThumbnailPreview(URL.createObjectURL(file));
      setError(null);
    }
  };

  const handleAddObjective = () => {
    setLearningObjectives([...learningObjectives, '']);
  };

  const handleObjectiveChange = (index: number, value: string) => {
    const newObjectives = [...learningObjectives];
    newObjectives[index] = value;
    setLearningObjectives(newObjectives);
  };

  const handleRemoveObjective = (index: number) => {
    setLearningObjectives(learningObjectives.filter((_, i) => i !== index));
  };

  const handleAddTag = () => {
    if (currentTag.trim() && !tags.includes(currentTag.trim())) {
      setTags([...tags, currentTag.trim()]);
      setCurrentTag('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!videoFile) {
      setError('Please select a video file');
      return;
    }

    if (!title || !description || !categoryId) {
      setError('Please fill in all required fields');
      return;
    }

    setUploading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append('video', videoFile);
      if (thumbnailFile) {
        formData.append('thumbnail', thumbnailFile);
      }
      formData.append('title', title);
      formData.append('description', description);
      formData.append('short_description', shortDescription);
      formData.append('category_id', categoryId);
      formData.append('crop_name', cropName);
      formData.append('disease_pest_name', diseasePestName);
      formData.append('video_type', videoType);
      formData.append('difficulty_level', difficultyLevel);
      formData.append('language', language);
      formData.append('duration', duration);
      formData.append('learning_objectives', JSON.stringify(learningObjectives.filter(o => o.trim())));
      formData.append('tags', JSON.stringify(tags));

      const token = localStorage.getItem('token');

      // Simulate progress for better UX
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => Math.min(prev + 10, 90));
      }, 500);

      const response = await fetch('/api/videos/upload', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formData
      });

      clearInterval(progressInterval);
      setUploadProgress(100);

      const data = await response.json();

      if (data.success) {
        setSuccess(true);
        setTimeout(() => {
          navigate('/admin/video-management');
        }, 2000);
      } else {
        setError(data.error || 'Failed to upload video');
      }
    } catch (err) {
      console.error('Upload error:', err);
      setError('Network error. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4, pb: 10 }}>
      <Box sx={{ mb: 3 }}>
        <Button
          startIcon={<BackIcon />}
          onClick={() => navigate(-1)}
          sx={{ mb: 2 }}
        >
          Back
        </Button>
        <Typography variant="h4" sx={{ fontWeight: 600, mb: 1 }}>
          Upload Educational Video
        </Typography>
        <Typography variant="body2" color="text.secondary">
          अपनी खुद की videos यहाँ upload करें (Upload your own videos here)
        </Typography>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError(null)}>
          {error}
        </Alert>
      )}

      {success && (
        <Alert severity="success" sx={{ mb: 3 }} icon={<CheckIcon />}>
          Video uploaded successfully! Redirecting...
        </Alert>
      )}

      <form onSubmit={handleSubmit}>
        <Stack spacing={3}>
          {/* Video Upload */}
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2 }}>
                1. Video File
              </Typography>

              <input
                type="file"
                accept="video/*"
                onChange={handleVideoChange}
                style={{ display: 'none' }}
                id="video-upload"
              />
              <label htmlFor="video-upload">
                <Button
                  variant="outlined"
                  component="span"
                  startIcon={<VideoIcon />}
                  fullWidth
                  sx={{ mb: 2 }}
                >
                  Select Video File (Max 500MB)
                </Button>
              </label>

              {videoFile && (
                <Paper variant="outlined" sx={{ p: 2, bgcolor: 'success.50' }}>
                  <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
                    <VideoIcon color="success" />
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {videoFile.name}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {(videoFile.size / (1024 * 1024)).toFixed(2)} MB
                        {duration && ` • ${Math.floor(parseInt(duration) / 60)}:${(parseInt(duration) % 60).toString().padStart(2, '0')} mins`}
                      </Typography>
                    </Box>
                    <CheckIcon color="success" />
                  </Stack>
                </Paper>
              )}

              {videoPreview && (
                <Box sx={{ mt: 2 }}>
                  <Typography variant="caption" color="text.secondary">
                    Preview:
                  </Typography>
                  <video
                    src={videoPreview}
                    controls
                    style={{ width: '100%', maxHeight: '300px', borderRadius: '8px', marginTop: '8px' }}
                  />
                </Box>
              )}
            </CardContent>
          </Card>

          {/* Thumbnail Upload */}
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2 }}>
                2. Thumbnail Image (Optional)
              </Typography>

              <input
                type="file"
                accept="image/*"
                onChange={handleThumbnailChange}
                style={{ display: 'none' }}
                id="thumbnail-upload"
              />
              <label htmlFor="thumbnail-upload">
                <Button
                  variant="outlined"
                  component="span"
                  startIcon={<ImageIcon />}
                  fullWidth
                  sx={{ mb: 2 }}
                >
                  Select Thumbnail (1280x720 recommended)
                </Button>
              </label>

              {thumbnailPreview && (
                <Box sx={{ mt: 2, textAlign: 'center' }}>
                  <img
                    src={thumbnailPreview}
                    alt="Thumbnail preview"
                    style={{ maxWidth: '100%', maxHeight: '200px', borderRadius: '8px' }}
                  />
                </Box>
              )}
            </CardContent>
          </Card>

          {/* Basic Information */}
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2 }}>
                3. Basic Information
              </Typography>

              <Stack spacing={2}>
                <TextField
                  label="Title (शीर्षक) *"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  fullWidth
                  required
                  placeholder="e.g., टमाटर में अगेती झुलसा रोग का विकास"
                />

                <TextField
                  label="Short Description (संक्षिप्त विवरण)"
                  value={shortDescription}
                  onChange={(e) => setShortDescription(e.target.value)}
                  fullWidth
                  multiline
                  rows={2}
                  placeholder="Brief summary for preview cards"
                />

                <TextField
                  label="Detailed Description (विस्तृत विवरण) *"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  fullWidth
                  required
                  multiline
                  rows={4}
                  placeholder="Complete description of the video content..."
                />
              </Stack>
            </CardContent>
          </Card>

          {/* Classification */}
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2 }}>
                4. Classification
              </Typography>

              <Stack spacing={2}>
                <FormControl fullWidth required>
                  <InputLabel>Category (श्रेणी)</InputLabel>
                  <Select
                    value={categoryId}
                    onChange={(e) => setCategoryId(e.target.value)}
                    label="Category (श्रेणी)"
                  >
                    {categories.map((cat) => (
                      <MenuItem key={cat.id} value={cat.id}>
                        {cat.category_name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

                <TextField
                  label="Crop Name (फसल का नाम)"
                  value={cropName}
                  onChange={(e) => setCropName(e.target.value)}
                  fullWidth
                  placeholder="e.g., Tomato, Rice, Wheat"
                />

                <TextField
                  label="Disease/Pest Name (रोग/कीट का नाम)"
                  value={diseasePestName}
                  onChange={(e) => setDiseasePestName(e.target.value)}
                  fullWidth
                  placeholder="e.g., Early Blight, Fruit Borer"
                />

                <FormControl fullWidth>
                  <InputLabel>Video Type (वीडियो प्रकार)</InputLabel>
                  <Select
                    value={videoType}
                    onChange={(e) => setVideoType(e.target.value)}
                    label="Video Type (वीडियो प्रकार)"
                  >
                    <MenuItem value="Disease Development">Disease Development</MenuItem>
                    <MenuItem value="Pest Attack">Pest Attack</MenuItem>
                    <MenuItem value="Symptoms">Symptoms Recognition</MenuItem>
                    <MenuItem value="Treatment">Treatment Method</MenuItem>
                    <MenuItem value="Prevention">Prevention Technique</MenuItem>
                    <MenuItem value="Field Demo">Field Demonstration</MenuItem>
                    <MenuItem value="IPM">IPM Strategy</MenuItem>
                  </Select>
                </FormControl>

                <FormControl fullWidth>
                  <InputLabel>Difficulty Level</InputLabel>
                  <Select
                    value={difficultyLevel}
                    onChange={(e) => setDifficultyLevel(e.target.value)}
                    label="Difficulty Level"
                  >
                    <MenuItem value="Beginner">Beginner (शुरुआती)</MenuItem>
                    <MenuItem value="Intermediate">Intermediate (मध्यम)</MenuItem>
                    <MenuItem value="Advanced">Advanced (उन्नत)</MenuItem>
                  </Select>
                </FormControl>

                <FormControl fullWidth>
                  <InputLabel>Language (भाषा)</InputLabel>
                  <Select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    label="Language (भाषा)"
                  >
                    <MenuItem value="hi">Hindi (हिंदी)</MenuItem>
                    <MenuItem value="en">English</MenuItem>
                    <MenuItem value="hi-en">Hindi + English</MenuItem>
                  </Select>
                </FormControl>

                <TextField
                  label="Duration (seconds)"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  fullWidth
                  type="number"
                  placeholder="Auto-detected or enter manually"
                />
              </Stack>
            </CardContent>
          </Card>

          {/* Learning Objectives */}
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2 }}>
                5. Learning Objectives (सीखने के उद्देश्य)
              </Typography>

              {learningObjectives.map((objective, index) => (
                <Stack key={index} direction="row" spacing={1} sx={{ mb: 2 }}>
                  <TextField
                    label={`Objective ${index + 1}`}
                    value={objective}
                    onChange={(e) => handleObjectiveChange(index, e.target.value)}
                    fullWidth
                    placeholder="e.g., Identify early symptoms of disease"
                  />
                  <IconButton
                    color="error"
                    onClick={() => handleRemoveObjective(index)}
                    disabled={learningObjectives.length === 1}
                  >
                    <DeleteIcon />
                  </IconButton>
                </Stack>
              ))}

              <Button
                startIcon={<AddIcon />}
                onClick={handleAddObjective}
                variant="outlined"
                size="small"
              >
                Add Objective
              </Button>
            </CardContent>
          </Card>

          {/* Tags */}
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2 }}>
                6. Tags (टैग्स)
              </Typography>

              <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
                <TextField
                  label="Add Tag"
                  value={currentTag}
                  onChange={(e) => setCurrentTag(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddTag();
                    }
                  }}
                  fullWidth
                  placeholder="e.g., Tomato, Disease, Fungal"
                />
                <Button onClick={handleAddTag} variant="outlined">
                  Add
                </Button>
              </Stack>

              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {tags.map((tag) => (
                  <Chip
                    key={tag}
                    label={tag}
                    onDelete={() => handleRemoveTag(tag)}
                    color="primary"
                    variant="outlined"
                  />
                ))}
              </Box>
            </CardContent>
          </Card>

          {/* Upload Progress */}
          {uploading && (
            <Card>
              <CardContent>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  Uploading... {uploadProgress}%
                </Typography>
                <LinearProgress variant="determinate" value={uploadProgress} />
              </CardContent>
            </Card>
          )}

          {/* Submit Button */}
          <Stack direction="row" spacing={2}>
            <Button
              type="submit"
              variant="contained"
              size="large"
              startIcon={<UploadIcon />}
              disabled={uploading || !videoFile || !title || !description || !categoryId}
              fullWidth
            >
              {uploading ? 'Uploading...' : 'Upload Video'}
            </Button>
            <Button
              variant="outlined"
              size="large"
              onClick={() => navigate(-1)}
              disabled={uploading}
            >
              Cancel
            </Button>
          </Stack>
        </Stack>
      </form>
    </Container>
  );
};
