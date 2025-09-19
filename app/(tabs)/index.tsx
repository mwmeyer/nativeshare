import React from "react";
import { Image } from "expo-image";
import { Platform, StyleSheet, TouchableOpacity, Alert } from "react-native";
import * as Sharing from "expo-sharing";
import * as FileSystem from "expo-file-system/legacy";

import { HelloWave } from "@/components/hello-wave";
import ParallaxScrollView from "@/components/parallax-scroll-view";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Link } from "expo-router";

export default function HomeScreen() {
  const [selectedPDF, setSelectedPDF] = React.useState<string | null>(null);

  // Sample PDFs for demo purposes
  const samplePDFs = [
    "Research_Paper_2024.pdf",
    "Business_Report.pdf",
    "User_Manual.pdf",
    "Financial_Statement.pdf",
  ];

  const handleSelectSamplePDF = (pdfName: string) => {
    setSelectedPDF(pdfName);
    Alert.alert(
      "PDF Selected!",
      `${pdfName} is ready for chatting or sharing to AI assistants.`,
    );
  };

  const handleChatInApp = () => {
    if (!selectedPDF) {
      Alert.alert("No PDF", "Please select a PDF first");
      return;
    }
    Alert.alert(
      "Chat In-App",
      `Starting chat with ${selectedPDF}...\n\nThis would open your in-app chat interface with the PDF content.`,
    );
  };

  const handleShareToAI = async () => {
    if (!selectedPDF) {
      Alert.alert("No PDF", "Please select a PDF first");
      return;
    }

    try {
      const isAvailable = await Sharing.isAvailableAsync();
      if (!isAvailable) {
        Alert.alert(
          "Sharing Unavailable",
          "Sharing is not available on this device",
        );
        return;
      }

      if (Platform.OS === "web") {
        Alert.alert(
          "Web Limitation",
          "Web browsers can't share local files. You'd need to upload the PDF to share a URL instead.",
        );
      } else {
        // Create a temporary PDF file with sample content
        const fileName = selectedPDF;
        const fileUri = FileSystem.documentDirectory + fileName;

        // Sample PDF content as base64 (in a real app, this would be your actual PDF data)
        const samplePDFBase64 =
          "JVBERi0xLjQKMSAwIG9iago8PAovVHlwZSAvQ2F0YWxvZwovUGFnZXMgMiAwIFIKPj4KZW5kb2JqCjIgMCBvYmoKPDwKL1R5cGUgL1BhZ2VzCi9LaWRzIFszIDAgUl0KL0NvdW50IDEKPJ4KZW5kb2JqCjMgMCBvYmoKPDwKL1R5cGUgL1BhZ2UKL1BhcmVudCAyIDAgUgovTWVkaWFCb3ggWzAgMCA2MTIgNzkyXQovQ29udGVudHMgNCAwIFIKPj4KZW5kb2JqCjQgMCBvYmoKPDwKL0xlbmd0aCA0NAo+PgpzdHJlYW0KQlQKL0YxIDEyIFRmCjEwMCA3MDAgVGQKKFNhbXBsZSBQREY6ICVzKSBUagpFVApzdHJlYW0KZW5kb2JqCnhyZWYKMCA1CjAwMDAwMDAwMDAgNjU1MzUgZiAKMDAwMDAwMDAwOSAwMDAwMCBuIAowMDAwMDAwMDU4IDAwMDAwIG4gCjAwMDAwMDAxMTUgMDAwMDAgbiAKMDAwMDAwMDIwNyAwMDAwMCBuIAp0cmFpbGVyCjw8Ci9TaXplIDUKL1Jvb3QgMSAwIFIKPj4Kc3RhcnR4cmVmCjI5NQolJUVPRg==";

        try {
          // Write the PDF content using legacy API
          await FileSystem.writeAsStringAsync(fileUri, samplePDFBase64, {
            encoding: FileSystem.EncodingType.Base64,
          });

          // Share the PDF file
          await Sharing.shareAsync(fileUri, {
            dialogTitle: "Choose AI Assistant",
            mimeType: "application/pdf",
          });
        } catch (fileError) {
          console.error("Error creating/sharing PDF:", fileError);
          Alert.alert("Error", "Failed to create or share PDF file");
        }
      }
    } catch (error) {
      Alert.alert("Error", "Failed to share PDF: " + error);
    }
  };
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#A1CEDC", dark: "#1D3D47" }}
      headerImage={
        <Image
          source={require("@/assets/images/partial-react-logo.png")}
          style={styles.reactLogo}
        />
      }
    >
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Chat with PDF</ThemedText>
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Select Your PDF</ThemedText>
        <ThemedView style={styles.pdfGrid}>
          {samplePDFs.map((pdf, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.pdfItem,
                selectedPDF === pdf && styles.pdfItemSelected,
              ]}
              onPress={() => handleSelectSamplePDF(pdf)}
            >
              <ThemedText
                style={[
                  styles.pdfText,
                  selectedPDF === pdf && styles.pdfTextSelected,
                ]}
              >
                📄 {pdf}
              </ThemedText>
            </TouchableOpacity>
          ))}
        </ThemedView>
        {selectedPDF && (
          <ThemedText style={styles.selectedFile}>
            ✅ Selected: {selectedPDF}
          </ThemedText>
        )}
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Choose AI Option</ThemedText>
        <ThemedView style={styles.optionsContainer}>
          <TouchableOpacity style={styles.chatButton} onPress={handleChatInApp}>
            <ThemedText style={styles.buttonText}>💬 Chat In-App</ThemedText>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.shareButton}
            onPress={handleShareToAI}
          >
            <ThemedText style={styles.buttonText}>
              🤖 Share to AI Assistant
            </ThemedText>
          </TouchableOpacity>
        </ThemedView>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    alignItems: "center",
    gap: 4,
    marginBottom: 16,
  },

  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: "absolute",
  },
  pdfGrid: {
    gap: 8,
    marginVertical: 8,
  },
  pdfItem: {
    backgroundColor: "#F2F2F7",
    padding: 12,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: "transparent",
  },
  pdfItemSelected: {
    backgroundColor: "#E3F2FD",
    borderColor: "#007AFF",
  },
  pdfText: {
    fontSize: 14,
    fontWeight: "500",
  },
  pdfTextSelected: {
    color: "#007AFF",
    fontWeight: "600",
  },
  optionsContainer: {
    flexDirection: "row",
    gap: 12,
    marginVertical: 8,
  },
  chatButton: {
    backgroundColor: "#007AFF",
    padding: 16,
    borderRadius: 8,
    alignItems: "center",
    flex: 1,
  },
  shareButton: {
    backgroundColor: "#FF9500",
    padding: 16,
    borderRadius: 8,
    alignItems: "center",
    flex: 1,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
  selectedFile: {
    fontSize: 14,
    fontStyle: "italic",
    opacity: 0.8,
    textAlign: "center",
  },
});
