import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Button,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  LinearProgress,
  Alert,
  CircularProgress,
  Paper,
  Stack,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
  Divider
} from '@mui/material';
import {
  Timer as TimerIcon,
  CheckCircle as CheckIcon,
  Cancel as CancelIcon,
  EmojiEvents as TrophyIcon,
  Replay as RetryIcon
} from '@mui/icons-material';
import { useParams, useNavigate } from 'react-router-dom';

interface Question {
  id: number;
  topic_id: number;
  question_text: string;
  question_type: string;
  option_a: string;
  option_b: string;
  option_c: string;
  option_d: string;
  image_url: string | null;
}

interface QuizTopic {
  id: number;
  topic_name: string;
  topic_category: string;
  difficulty_level: string;
  passing_score: number;
  time_limit: number;
}

interface QuizResult {
  attempt_id: number;
  score: number;
  correct_answers: number;
  total_questions: number;
  passed: boolean;
  message: string;
  detailedResults?: Array<{
    question_id: number;
    question_text: string;
    your_answer: string;
    correct_answer: string;
    is_correct: boolean;
    explanation: string;
    options: {
      A: string;
      B: string;
      C: string;
      D: string;
    };
  }>;
}

export const QuizPage: React.FC = () => {
  const { topicId } = useParams<{ topicId: string }>();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [topic, setTopic] = useState<QuizTopic | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(0); // in seconds
  const [result, setResult] = useState<QuizResult | null>(null);
  const [submitDialogOpen, setSubmitDialogOpen] = useState(false);

  useEffect(() => {
    fetchQuizData();
  }, [topicId]);

  useEffect(() => {
    if (!quizStarted || quizCompleted) return;

    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          handleAutoSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [quizStarted, quizCompleted]);

  const fetchQuizData = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(`http://localhost:5000/api/learning/quiz-topics/${topicId}/questions`);
      const data = await response.json();

      if (data.success) {
        setTopic(data.topic);
        setQuestions(data.questions);
      } else {
        setError(data.error || 'Failed to fetch quiz data');
      }
    } catch (err) {
      console.error('Error fetching quiz data:', err);
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleStartQuiz = () => {
    if (topic) {
      setTimeRemaining(topic.time_limit * 60);
      setQuizStarted(true);
    }
  };

  const handleAnswerChange = (questionId: number, answer: string) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: answer.toUpperCase()  // Store in uppercase to match backend
    }));
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleSubmitQuiz = async () => {
    if (!topic) return;

    try {
      const timeTaken = (topic.time_limit * 60 - timeRemaining) / 60; // in minutes
      const token = localStorage.getItem('token');

      const response = await fetch('http://localhost:5000/api/learning/quiz-attempt', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          topic_id: topic.id,
          answers,
          time_taken: Math.round(timeTaken)
        })
      });

      const data = await response.json();

      if (data.success) {
        // Fetch complete question details with explanations
        const detailedResults = await fetchDetailedResults(data);
        setResult({ ...data, detailedResults });
        setQuizCompleted(true);
        setSubmitDialogOpen(false);
      } else {
        setError(data.error || 'Failed to submit quiz');
      }
    } catch (err) {
      console.error('Error submitting quiz:', err);
      setError('Network error. Please try again.');
    }
  };

  const fetchDetailedResults = async (resultData: QuizResult) => {
    try {
      const response = await fetch(`http://localhost:5000/api/learning/quiz-topics/${topicId}/questions`);
      const data = await response.json();

      if (data.success && data.questions) {
        return data.questions.map((q: Question) => {
          const yourAnswer = answers[q.id] || 'Not Answered';
          const correctAnswer = (q as any).correct_answer || '';
          // Both are now in uppercase, direct comparison works
          const isCorrect = yourAnswer === correctAnswer;

          return {
            question_id: q.id,
            question_text: q.question_text,
            your_answer: yourAnswer,
            correct_answer: correctAnswer,
            is_correct: isCorrect,
            explanation: (q as any).explanation || 'No explanation available',
            options: {
              A: q.option_a,
              B: q.option_b,
              C: q.option_c,
              D: q.option_d
            }
          };
        });
      }
      return [];
    } catch (err) {
      console.error('Error fetching detailed results:', err);
      return [];
    }
  };

  const handleAutoSubmit = () => {
    handleSubmitQuiz();
  };

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getAnsweredCount = (): number => {
    return Object.keys(answers).length;
  };

  const getProgressPercentage = (): number => {
    return (getAnsweredCount() / questions.length) * 100;
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '400px' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Alert severity="error">{error}</Alert>
        <Button variant="contained" onClick={() => navigate(-1)} sx={{ mt: 2 }}>
          Go Back
        </Button>
      </Container>
    );
  }

  if (!topic || questions.length === 0) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Alert severity="warning">No questions available for this quiz</Alert>
        <Button variant="contained" onClick={() => navigate(-1)} sx={{ mt: 2 }}>
          Go Back
        </Button>
      </Container>
    );
  }

  // Quiz Result Screen
  if (quizCompleted && result) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        {/* Summary Card */}
        <Card sx={{ mb: 4 }}>
          <CardContent sx={{ textAlign: 'center', py: 6 }}>
            {result.passed ? (
              <CheckIcon sx={{ fontSize: 100, color: 'success.main', mb: 2 }} />
            ) : (
              <CancelIcon sx={{ fontSize: 100, color: 'error.main', mb: 2 }} />
            )}

            <Typography variant="h3" gutterBottom sx={{ fontWeight: 600 }}>
              {result.passed ? 'Congratulations!' : 'Keep Learning!'}
            </Typography>

            <Typography variant="h1" sx={{ fontWeight: 700, color: result.passed ? 'success.main' : 'error.main', my: 3 }}>
              {result.score}%
            </Typography>

            <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
              {result.message}
            </Typography>

            <Box sx={{ my: 4 }}>
              <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(3, 1fr)' }, gap: 3, justifyContent: 'center' }}>
                <Paper variant="outlined" sx={{ p: 2 }}>
                  <Typography variant="h4" sx={{ fontWeight: 600, color: 'success.main' }}>
                    {result.correct_answers}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Correct
                  </Typography>
                </Paper>
                <Paper variant="outlined" sx={{ p: 2 }}>
                  <Typography variant="h4" sx={{ fontWeight: 600, color: 'error.main' }}>
                    {result.total_questions - result.correct_answers}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Incorrect
                  </Typography>
                </Paper>
                <Paper variant="outlined" sx={{ p: 2 }}>
                  <Typography variant="h4" sx={{ fontWeight: 600 }}>
                    {topic.passing_score}%
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Passing Score
                  </Typography>
                </Paper>
              </Box>
            </Box>

            <Stack direction="row" spacing={2} sx={{ mt: 4, justifyContent: 'center' }}>
              <Button
                variant="outlined"
                startIcon={<RetryIcon />}
                onClick={() => {
                  setQuizStarted(false);
                  setQuizCompleted(false);
                  setAnswers({});
                  setCurrentQuestionIndex(0);
                  setResult(null);
                  fetchQuizData();
                }}
              >
                Retry Quiz
              </Button>
              <Button variant="contained" onClick={() => navigate('/student/dashboard')}>
                Back to Dashboard
              </Button>
            </Stack>
          </CardContent>
        </Card>

        {/* Detailed Answers Section */}
        {result.detailedResults && result.detailedResults.length > 0 && (
          <>
            <Typography variant="h5" sx={{ mb: 3, fontWeight: 600 }}>
              📝 Detailed Answers & Explanations
            </Typography>

            <Stack spacing={3}>
              {result.detailedResults.map((item, index) => (
                <Card
                  key={item.question_id}
                  sx={{
                    border: 2,
                    borderColor: item.is_correct ? 'success.main' : 'error.main',
                    bgcolor: item.is_correct ? 'success.50' : 'error.50'
                  }}
                >
                  <CardContent>
                    {/* Question Header */}
                    <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 2 }}>
                      <Box
                        sx={{
                          minWidth: 40,
                          height: 40,
                          borderRadius: '50%',
                          bgcolor: item.is_correct ? 'success.main' : 'error.main',
                          color: 'white',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontWeight: 'bold',
                          mr: 2
                        }}
                      >
                        {index + 1}
                      </Box>
                      <Box sx={{ flex: 1 }}>
                        <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                          {item.question_text}
                        </Typography>

                        {/* Student's Answer Info */}
                        <Box sx={{ mb: 2, p: 1.5, bgcolor: 'info.50', borderRadius: 1, border: 1, borderColor: 'info.main' }}>
                          <Typography variant="body2" sx={{ fontWeight: 600, color: 'info.main' }}>
                            📌 Your Selected Answer: {item.your_answer === 'Not Answered' ? 'Not Answered' : `Option ${item.your_answer}`}
                          </Typography>
                          <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
                            Correct Answer: Option {item.correct_answer}
                          </Typography>
                        </Box>

                        {/* Options */}
                        <Box sx={{ mt: 2, pl: 2 }}>
                          {Object.entries(item.options).map(([key, value]) => {
                            const isYourAnswer = item.your_answer === key;
                            const isCorrectAnswer = item.correct_answer === key;

                            // Show "Your Answer" badge for correct answers too
                            const showYourAnswerBadge = isYourAnswer;

                            return (
                              <Box
                                key={key}
                                sx={{
                                  p: 1.5,
                                  mb: 1,
                                  borderRadius: 1,
                                  border: 1,
                                  borderColor: isCorrectAnswer ? 'success.main' : (isYourAnswer && !isCorrectAnswer ? 'error.main' : 'grey.300'),
                                  bgcolor: isCorrectAnswer ? 'success.50' : (isYourAnswer && !isCorrectAnswer ? 'error.50' : 'transparent'),
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'space-between'
                                }}
                              >
                                <Typography sx={{ fontWeight: isCorrectAnswer || isYourAnswer ? 'bold' : 'normal' }}>
                                  {key}) {value}
                                </Typography>
                                <Box sx={{ display: 'flex', gap: 1 }}>
                                  {isCorrectAnswer && (
                                    <Chip
                                      label="✓ Correct Answer"
                                      size="small"
                                      color="success"
                                    />
                                  )}
                                  {showYourAnswerBadge && (
                                    <Chip
                                      label={isCorrectAnswer ? "✓ Your Answer (Correct!)" : "✗ Your Answer (Wrong)"}
                                      size="small"
                                      color={isCorrectAnswer ? "success" : "error"}
                                    />
                                  )}
                                </Box>
                              </Box>
                            );
                          })}
                        </Box>

                        {/* Explanation */}
                        <Box
                          sx={{
                            mt: 3,
                            p: 2,
                            bgcolor: 'info.50',
                            borderLeft: 4,
                            borderColor: 'info.main',
                            borderRadius: 1
                          }}
                        >
                          <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1, color: 'info.main' }}>
                            💡 Explanation:
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {item.explanation}
                          </Typography>
                        </Box>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              ))}
            </Stack>

            {/* Back to Dashboard Button at Bottom */}
            <Box sx={{ mt: 4, textAlign: 'center' }}>
              <Button
                variant="contained"
                size="large"
                onClick={() => navigate('/student/dashboard')}
              >
                Back to Dashboard
              </Button>
            </Box>
          </>
        )}
      </Container>
    );
  }

  // Quiz Start Screen
  if (!quizStarted) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Card>
          <CardContent sx={{ p: 4 }}>
            <Typography variant="h4" gutterBottom sx={{ fontWeight: 600 }}>
              {topic.topic_name}
            </Typography>

            <Stack direction="row" spacing={2} sx={{ mb: 3 }}>
              <Chip label={topic.topic_category} color="primary" />
              <Chip label={topic.difficulty_level} color="secondary" />
            </Stack>

            <Divider sx={{ my: 3 }} />

            <Typography variant="h6" gutterBottom>
              Quiz Instructions
            </Typography>

            <Box component="ul" sx={{ pl: 3 }}>
              <li>
                <Typography variant="body1" sx={{ mb: 2 }}>
                  Total Questions: <strong>{questions.length}</strong>
                </Typography>
              </li>
              <li>
                <Typography variant="body1" sx={{ mb: 2 }}>
                  Time Limit: <strong>{topic.time_limit} minutes</strong>
                </Typography>
              </li>
              <li>
                <Typography variant="body1" sx={{ mb: 2 }}>
                  Passing Score: <strong>{topic.passing_score}%</strong>
                </Typography>
              </li>
              <li>
                <Typography variant="body1" sx={{ mb: 2 }}>
                  You can navigate between questions, but time will keep running
                </Typography>
              </li>
              <li>
                <Typography variant="body1" sx={{ mb: 2 }}>
                  Quiz will auto-submit when time runs out
                </Typography>
              </li>
            </Box>

            <Alert severity="info" sx={{ mt: 3 }}>
              Make sure you have a stable internet connection before starting the quiz
            </Alert>

            <Stack direction="row" spacing={2} sx={{ mt: 4 }}>
              <Button variant="outlined" onClick={() => navigate(-1)}>
                Cancel
              </Button>
              <Button variant="contained" size="large" onClick={handleStartQuiz} fullWidth>
                Start Quiz
              </Button>
            </Stack>
          </CardContent>
        </Card>
      </Container>
    );
  }

  // Quiz Question Screen
  const currentQuestion = questions[currentQuestionIndex];

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Timer and Progress Header */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Stack direction="row" spacing={2} sx={{ justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
            <Box>
              <Typography variant="body2" color="text.secondary">
                Question {currentQuestionIndex + 1} of {questions.length}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Answered: {getAnsweredCount()} / {questions.length}
              </Typography>
            </Box>

            <Chip
              icon={<TimerIcon />}
              label={formatTime(timeRemaining)}
              color={timeRemaining < 60 ? 'error' : 'default'}
              sx={{ fontWeight: 600, fontSize: '1rem', py: 2 }}
            />
          </Stack>

          <LinearProgress
            variant="determinate"
            value={getProgressPercentage()}
            sx={{ mt: 2, height: 8, borderRadius: 1 }}
          />
        </CardContent>
      </Card>

      {/* Question Card */}
      <Card>
        <CardContent sx={{ p: 4 }}>
          <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, mb: 3 }}>
            {currentQuestion.question_text}
          </Typography>

          {currentQuestion.image_url && (
            <Box sx={{ mb: 3, textAlign: 'center' }}>
              <img
                src={currentQuestion.image_url}
                alt="Question"
                style={{ maxWidth: '100%', maxHeight: '300px', borderRadius: '8px' }}
              />
            </Box>
          )}

          <FormControl component="fieldset" fullWidth>
            <RadioGroup
              value={answers[currentQuestion.id] || ''}
              onChange={(e) => handleAnswerChange(currentQuestion.id, e.target.value)}
            >
              {['a', 'b', 'c', 'd'].map((option) => {
                const optionKey = `option_${option}` as keyof Question;
                const optionText = currentQuestion[optionKey];

                if (!optionText) return null;

                // Compare in uppercase
                const isSelected = answers[currentQuestion.id] === option.toUpperCase();

                return (
                  <Paper
                    key={option}
                    variant="outlined"
                    sx={{
                      p: 2,
                      mb: 2,
                      cursor: 'pointer',
                      border: isSelected ? 2 : 1,
                      borderColor: isSelected ? 'primary.main' : 'divider',
                      bgcolor: isSelected ? 'primary.50' : 'transparent',
                      '&:hover': {
                        bgcolor: 'action.hover'
                      }
                    }}
                    onClick={() => handleAnswerChange(currentQuestion.id, option)}
                  >
                    <FormControlLabel
                      value={option}
                      control={<Radio checked={isSelected} />}
                      label={
                        <Typography variant="body1">
                          <strong>{option.toUpperCase()}.</strong> {optionText}
                        </Typography>
                      }
                      sx={{ width: '100%', m: 0 }}
                    />
                  </Paper>
                );
              })}
            </RadioGroup>
          </FormControl>

          {/* Navigation Buttons */}
          <Stack direction="row" sx={{ mt: 4, justifyContent: 'space-between' }}>
            <Button
              variant="outlined"
              onClick={handlePrevious}
              disabled={currentQuestionIndex === 0}
            >
              Previous
            </Button>

            <Stack direction="row" spacing={2}>
              {currentQuestionIndex === questions.length - 1 ? (
                <Button
                  variant="contained"
                  color="success"
                  onClick={() => setSubmitDialogOpen(true)}
                >
                  Submit Quiz
                </Button>
              ) : (
                <Button variant="contained" onClick={handleNext}>
                  Next
                </Button>
              )}
            </Stack>
          </Stack>

          {/* Question Navigator */}
          <Box sx={{ mt: 4 }}>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Jump to Question:
            </Typography>
            <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 1 }}>
              {questions.map((q, index) => (
                <Button
                  key={q.id}
                  size="small"
                  variant={index === currentQuestionIndex ? 'contained' : 'outlined'}
                  color={answers[q.id] ? 'success' : 'inherit'}
                  onClick={() => setCurrentQuestionIndex(index)}
                  sx={{ minWidth: 40 }}
                >
                  {index + 1}
                </Button>
              ))}
            </Stack>
          </Box>
        </CardContent>
      </Card>

      {/* Submit Confirmation Dialog */}
      <Dialog open={submitDialogOpen} onClose={() => setSubmitDialogOpen(false)}>
        <DialogTitle>Submit Quiz?</DialogTitle>
        <DialogContent>
          <Typography variant="body1" sx={{ mb: 2 }}>
            You have answered <strong>{getAnsweredCount()}</strong> out of <strong>{questions.length}</strong> questions.
          </Typography>
          {getAnsweredCount() < questions.length && (
            <Alert severity="warning" sx={{ mt: 2 }}>
              You have {questions.length - getAnsweredCount()} unanswered questions.
              Unanswered questions will be marked as incorrect.
            </Alert>
          )}
          <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
            Are you sure you want to submit?
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setSubmitDialogOpen(false)}>
            Continue Quiz
          </Button>
          <Button onClick={handleSubmitQuiz} variant="contained" color="success">
            Submit
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};
