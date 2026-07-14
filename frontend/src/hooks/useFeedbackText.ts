import { colors } from "@/styles/global";
import { useRef, useState } from "react";
import { ColorValue } from "react-native";

export type FeedbackText = {
  text: string;
  color: ColorValue;
}

export type FeedbackType = "good" | "bad"
export type FeedbackTextSetter = (text: string, type?: FeedbackType) => void

export function useFeedbackText(showTime: number = 3000)
: [feedbackText: FeedbackText, setFeedbackText: FeedbackTextSetter] {
  const [feedbackText, setFeedbackText] = useState<FeedbackText>({
    text: 'feedback',
    color: "transparent"
  });

  const timeoutID = useRef<number | null>(null)

  function showFeedback(text: string, type: FeedbackType = "bad") {
    setFeedbackText({
      text,
      color: getColorFromFeedbackType(type) 
    });

    if (timeoutID.current != null) {
      clearTimeout(timeoutID.current);
    }
  
    timeoutID.current = setTimeout(() => {
      setFeedbackText({
        text: 'feedback',
        color: 'transparent'
      });
    }, showTime);
  }

  return [
    feedbackText,
    showFeedback
  ]
}

function getColorFromFeedbackType(type: FeedbackType): ColorValue {
  switch (type) {
    case "good":
      return colors.success;
    case "bad":
      return colors.error;
  }
}