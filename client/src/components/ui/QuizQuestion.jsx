import { useState } from "react";
import { Button, Card, Form } from "react-bootstrap";
import { toast } from "react-toastify";
import axiosInstance from "../../api/client";

const QuizQuestion = ({ question, onCorrectAnswer, onSubmit }) => {
  const [selectedOption, setSelectedOption] = useState("");
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const handleSubmit = async () => {
    if (!selectedOption) {
      toast("You need to choose an option before submitting.", {
        type: "error",
      });
      return;
    }

    const response = await axiosInstance.post("/lessons/check-answer", {
      questionId: question.id,
      answerId: selectedOption,
    });

    const { isCorrect } = response.data;
    const correct = isCorrect;

    setIsCorrect(correct);
    setShowResult(true);
    onSubmit();

    if (correct) {
      toast("Correct! 🎉 You can now proceed to the next lesson.", {
        type: "success",
      });
      onCorrectAnswer();
    } else {
      toast("Incorrect! 😔 Don't worry, try again! Learning is a process.", {
        type: "error",
      });
    }
  };

  const handleTryAgain = () => {
    setSelectedOption("");
    setShowResult(false);
    setIsCorrect(false);
  };

  return (
    <Card className="mt-4">
      <Card.Header>
        <div className="d-flex align-items-center gap-2">
          <span>🧠</span>
          <span>Knowledge Check</span>
        </div>
      </Card.Header>

      <Card.Body className="d-flex flex-column gap-4">
        <p className="fs-5 fw-medium">{question.text}</p>

        {!showResult ? (
          <>
            <Form>
              {question.answers.map((option) => (
                <Form.Check
                  key={option.id}
                  type="radio"
                  id={option.id.toString()}
                  name="quiz-option"
                  label={option.text}
                  value={option.id.toString()}
                  checked={selectedOption === option.id.toString()}
                  onChange={(e) => setSelectedOption(e.target.value)}
                  className="p-3 mb-2 border rounded hover-bg-light"
                />
              ))}
            </Form>

            <Button onClick={handleSubmit} className="w-100">
              Submit Answer
            </Button>
          </>
        ) : (
          <div className="d-flex flex-column gap-3">
            <div
              className={`p-3 rounded ${
                isCorrect
                  ? "bg-success bg-opacity-10 border border-success"
                  : "bg-danger bg-opacity-10 border border-danger"
              }`}
            >
              <p
                className={`fw-medium mb-0 ${
                  isCorrect ? "text-success" : "text-danger"
                }`}
              >
                {isCorrect ? "✅ Correct!" : "❌ Incorrect"}
              </p>

              {!isCorrect && (
                <div className="mt-2">
                  <p className="small text-danger">
                    The correct answer is:{" "}
                    <strong>
                      {question.answers.find((opt) => opt.isCorrect)?.text}
                    </strong>
                  </p>
                </div>
              )}
            </div>

            {!isCorrect && (
              <Button
                onClick={handleTryAgain}
                variant="outline-primary"
                className="w-100"
              >
                Try Again
              </Button>
            )}
          </div>
        )}
      </Card.Body>
    </Card>
  );
};

export default QuizQuestion;
