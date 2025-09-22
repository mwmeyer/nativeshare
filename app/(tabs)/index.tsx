import React from "react";
import {
  Platform,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ScrollView,
} from "react-native";
import * as Sharing from "expo-sharing";
import * as FileSystem from "expo-file-system/legacy";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { IconSymbol } from "@/components/ui/icon-symbol";

export default function HomeScreen() {
  const [selectedPDF, setSelectedPDF] = React.useState<string | null>(null);

  // Sample PDFs for demo purposes
  const samplePDFs = [
    {
      name: "Research_Paper_2024.pdf",
      size: "2.4 MB",
      pages: 24,
      type: "research",
    },
    {
      name: "Business_Report.pdf",
      size: "1.8 MB",
      pages: 18,
      type: "business",
    },
    { name: "User_Manual.pdf", size: "3.2 MB", pages: 42, type: "manual" },
    {
      name: "Financial_Statement.pdf",
      size: "892 KB",
      pages: 8,
      type: "finance",
    },
  ];

  const handleSelectSamplePDF = (pdf: any) => {
    setSelectedPDF(pdf.name);
    Alert.alert(
      "PDF Selected!",
      `${pdf.name} (${pdf.size}) is ready for chatting or sharing to AI assistants.`,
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
    <ThemedView style={styles.container}>
      <ThemedView style={styles.header}>
        <ThemedText type="title" style={styles.headerTitle}>
          My Documents
        </ThemedText>
        <ThemedText style={styles.headerSubtitle}>
          Select a PDF to analyze
        </ThemedText>
      </ThemedView>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <ThemedView style={styles.pdfGrid}>
          {samplePDFs.map((pdf, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.pdfItem,
                selectedPDF === pdf.name && styles.pdfItemSelected,
              ]}
              onPress={() => handleSelectSamplePDF(pdf)}
            >
              <ThemedView style={styles.pdfItemContent}>
                <ThemedView style={styles.pdfIcon}>
                  <IconSymbol name="doc.text.fill" size={24} color="#FF3B30" />
                </ThemedView>
                <ThemedView style={styles.pdfInfo}>
                  <ThemedText
                    style={[
                      styles.pdfName,
                      selectedPDF === pdf.name && styles.pdfNameSelected,
                    ]}
                  >
                    {pdf.name}
                  </ThemedText>
                  <ThemedText style={styles.pdfDetails}>
                    {pdf.size} • {pdf.pages} pages
                  </ThemedText>
                </ThemedView>
                {selectedPDF === pdf.name && (
                  <IconSymbol
                    name="checkmark.circle.fill"
                    size={20}
                    color="#007AFF"
                  />
                )}
              </ThemedView>
            </TouchableOpacity>
          ))}
        </ThemedView>

        {selectedPDF && (
          <ThemedView style={styles.actionsContainer}>
            <ThemedText style={styles.actionsTitle}>
              What would you like to do?
            </ThemedText>
            <ThemedView style={styles.optionsContainer}>
              <TouchableOpacity
                style={styles.chatButton}
                onPress={handleChatInApp}
              >
                <IconSymbol name="bubble.left.fill" size={20} color="white" />
                <ThemedText style={styles.buttonText}>Chat In-App</ThemedText>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.shareButton}
                onPress={handleShareToAI}
              >
                <IconSymbol
                  name="square.and.arrow.up.fill"
                  size={20}
                  color="white"
                />
                <ThemedText style={styles.buttonText}>Share to AI</ThemedText>
              </TouchableOpacity>
            </ThemedView>
          </ThemedView>
        )}
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: Platform.OS === "ios" ? 60 : 40,
    paddingBottom: 20,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: "700",
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 16,
    opacity: 0.7,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  pdfGrid: {
    gap: 12,
  },
  pdfItem: {
    backgroundColor: "#F8F9FA",
    borderRadius: 16,
    padding: 16,
    borderWidth: 2,
    borderColor: "transparent",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  pdfItemSelected: {
    backgroundColor: "#F0F8FF",
    borderColor: "#007AFF",
    shadowColor: "#007AFF",
    shadowOpacity: 0.2,
  },
  pdfItemContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  pdfIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: "#FFF",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  pdfInfo: {
    flex: 1,
  },
  pdfName: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
  },
  pdfNameSelected: {
    color: "#007AFF",
  },
  pdfDetails: {
    fontSize: 13,
    opacity: 0.6,
  },
  actionsContainer: {
    marginTop: 24,
    marginBottom: 32,
  },
  actionsTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 16,
    textAlign: "center",
  },
  optionsContainer: {
    flexDirection: "row",
    gap: 12,
  },
  chatButton: {
    backgroundColor: "#007AFF",
    padding: 18,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    flexDirection: "row",
    gap: 8,
    shadowColor: "#007AFF",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  shareButton: {
    backgroundColor: "#FF9500",
    padding: 18,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    flexDirection: "row",
    gap: 8,
    shadowColor: "#FF9500",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
});
