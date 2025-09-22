import React, { useState, useEffect } from "react";
import {
  Platform,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  KeyboardAvoidingView,
  ActivityIndicator,
} from "react-native";
import { useLocalSearchParams } from "expo-router";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { IconSymbol } from "@/components/ui/icon-symbol";

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

export default function ChatScreen() {
  const { selectedPDF } = useLocalSearchParams();
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (selectedPDF) {
      // Simulate loading the PDF
      setIsLoading(true);
      setTimeout(() => {
        const welcomeMessage: Message = {
          id: "1",
          text: `I've loaded "${selectedPDF}" and analyzed its content. I can help you understand your medical document. What would you like to know?`,
          isUser: false,
          timestamp: new Date(),
        };
        setMessages([welcomeMessage]);
        setIsLoading(false);
      }, 2000);
    } else {
      // Default message when no PDF is loaded
      const defaultMessage: Message = {
        id: "1",
        text: "Hi! I'm ready to help you chat with your medical documents. Select a PDF from the home tab and I'll analyze its content for you.",
        isUser: false,
        timestamp: new Date(),
      };
      setMessages([defaultMessage]);
    }
  }, [selectedPDF]);

  const handleSendMessage = () => {
    if (inputText.trim() === "" || isLoading) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText.trim(),
      isUser: true,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText("");

    // Simulate AI response
    setIsLoading(true);
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: getAIResponse(inputText.trim()),
        isUser: false,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiResponse]);
      setIsLoading(false);
    }, 1500);
  };

  const getAIResponse = (userInput: string): string => {
    const medicalResponses = [
      "Based on your medical document, I can see several key findings. Let me break down the important information for you.",
      "This appears to show normal ranges for most parameters. I'd be happy to explain what specific values mean for your health.",
      "I notice some values that might need attention. Would you like me to explain what these results typically indicate?",
      "Your medical document contains important information about your health status. I can help interpret these findings in simple terms.",
      "From what I can see in this report, there are several areas we should discuss. What specific aspect would you like me to explain?",
      "These test results show your current health markers. I can help you understand what each section means and any follow-up that might be needed.",
    ];

    if (!selectedPDF) {
      return "Please select a medical document from the home tab first, and I'll help you understand its contents.";
    }

    return medicalResponses[
      Math.floor(Math.random() * medicalResponses.length)
    ];
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ThemedView style={styles.header}>
        <IconSymbol name="doc.text.fill" size={24} color="#007AFF" />
        <ThemedView style={styles.headerInfo}>
          <ThemedText type="subtitle" style={styles.headerTitle}>
            Medical Assistant
          </ThemedText>
          {selectedPDF && (
            <ThemedText style={styles.headerSubtitle}>{selectedPDF}</ThemedText>
          )}
        </ThemedView>
        {isLoading && <ActivityIndicator size="small" color="#007AFF" />}
      </ThemedView>

      <ScrollView
        style={styles.messagesContainer}
        contentContainerStyle={styles.messagesContent}
        showsVerticalScrollIndicator={false}
      >
        {messages.map((message) => (
          <ThemedView
            key={message.id}
            style={[
              styles.messageContainer,
              message.isUser ? styles.userMessage : styles.aiMessage,
            ]}
          >
            <ThemedText
              style={[
                styles.messageText,
                message.isUser ? styles.userMessageText : styles.aiMessageText,
              ]}
            >
              {message.text}
            </ThemedText>
            <ThemedText style={styles.timestamp}>
              {message.timestamp.toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </ThemedText>
          </ThemedView>
        ))}

        {isLoading && (
          <ThemedView style={[styles.messageContainer, styles.aiMessage]}>
            <ThemedView style={styles.typingIndicator}>
              <ActivityIndicator size="small" color="#666" />
              <ThemedText style={styles.typingText}>Analyzing...</ThemedText>
            </ThemedView>
          </ThemedView>
        )}
      </ScrollView>

      <ThemedView style={styles.inputContainer}>
        <ThemedView style={styles.inputWrapper}>
          <TextInput
            style={styles.textInput}
            value={inputText}
            onChangeText={setInputText}
            placeholder="Ask about your medical document..."
            placeholderTextColor="#999"
            multiline
            maxLength={500}
            onSubmitEditing={handleSendMessage}
            blurOnSubmit={false}
            returnKeyType="send"
          />
          <TouchableOpacity
            style={[
              styles.sendButton,
              inputText.trim()
                ? styles.sendButtonActive
                : styles.sendButtonInactive,
            ]}
            onPress={handleSendMessage}
            disabled={!inputText.trim() || isLoading}
          >
            <IconSymbol
              name="paperplane.fill"
              size={20}
              color={inputText.trim() && !isLoading ? "#FFFFFF" : "#999"}
            />
          </TouchableOpacity>
        </ThemedView>
      </ThemedView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    paddingTop: Platform.OS === "ios" ? 60 : 20,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E5EA",
    gap: 12,
  },
  headerInfo: {
    flex: 1,
  },
  headerTitle: {
    fontWeight: "600",
    fontSize: 16,
  },
  headerSubtitle: {
    fontSize: 12,
    opacity: 0.6,
    marginTop: 2,
  },
  messagesContainer: {
    flex: 1,
  },
  messagesContent: {
    padding: 20,
    paddingBottom: 30,
  },
  messageContainer: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    marginHorizontal: -20,
  },
  userMessage: {
    backgroundColor: "#F0F8FF",
  },
  aiMessage: {
    backgroundColor: "#FFFFFF",
  },
  userMessageText: {
    color: "#1D1D1F",
  },
  aiMessageText: {
    color: "#1D1D1F",
  },
  messageText: {
    fontSize: 16,
    lineHeight: 22,
  },
  timestamp: {
    fontSize: 11,
    opacity: 0.6,
    marginTop: 4,
  },
  inputContainer: {
    padding: 20,
    paddingBottom: Platform.OS === "ios" ? 34 : 20,
    borderTopWidth: 1,
    borderTopColor: "#E5E5EA",
    backgroundColor: "#FFFFFF",
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "flex-end",
    backgroundColor: "#F8F9FA",
    borderRadius: 25,
    paddingHorizontal: 18,
    paddingVertical: 10,
    gap: 12,
    borderWidth: 1,
    borderColor: "#E5E5EA",
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    lineHeight: 22,
    maxHeight: 120,
    minHeight: 44,
    paddingVertical: 10,
    color: "#000",
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  sendButtonActive: {
    backgroundColor: "#007AFF",
  },
  sendButtonInactive: {
    backgroundColor: "#E5E5EA",
  },
  typingIndicator: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  typingText: {
    fontSize: 14,
    opacity: 0.6,
    fontStyle: "italic",
  },
});
