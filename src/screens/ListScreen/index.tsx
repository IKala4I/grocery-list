import React from "react";
import { SectionList, StyleSheet } from "react-native";
import { Box, Heading, VStack, Spinner, Text } from "@gluestack-ui/themed";
import { ItemForm } from "../../components/ItemForm";
import { ItemRow } from "../../components/ItemRow";
import { useListScreen } from "./useListScreen";
import { COLORS, SPACING } from "../../theme/theme";

export default function ListScreen() {
  const { isLoading, error, refetch, sections } = useListScreen();

  return (
    <Box style={styles.container}>
      <Heading style={styles.heading}>Grocery List</Heading>
      <VStack style={styles.stack}>
        <ItemForm />
        {isLoading ? (
          <Spinner />
        ) : error ? (
          <VStack style={styles.errorContainer}>
            <Text style={styles.errorText}>
              Failed to load items. {String(error)}
            </Text>
            <Text onPress={() => refetch()} style={styles.retryText}>
              Tap to retry
            </Text>
          </VStack>
        ) : (
          <SectionList
            style={styles.list}
            sections={sections}
            keyExtractor={(item) => String(item.id)}
            renderItem={({ item }) => <ItemRow item={item} />}
            renderSectionHeader={({ section }) => (
              <Heading size="sm" style={styles.sectionHeader}>
                {section.title}
              </Heading>
            )}
            ItemSeparatorComponent={() => <Box style={styles.separator} />}
            SectionSeparatorComponent={() => (
              <Box style={styles.sectionSeparator} />
            )}
            contentContainerStyle={styles.contentContainer}
            ListEmptyComponent={() => (
              <Text style={styles.emptyText}>
                No items yet. Add your first item above.
              </Text>
            )}
            stickySectionHeadersEnabled={false}
            showsVerticalScrollIndicator={false}
          />
        )}
      </VStack>
    </Box>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: SPACING.large,
  },
  heading: { marginBottom: SPACING.medium },
  stack: { flex: 1 },
  errorContainer: { marginTop: SPACING.large },
  errorText: { color: COLORS.error },
  retryText: { color: COLORS.blue, marginTop: SPACING.small },
  list: { flex: 1 },
  contentContainer: { paddingVertical: SPACING.small },
  separator: { height: SPACING.small },
  sectionHeader: { marginBottom: SPACING.small },
  sectionSeparator: { height: SPACING.medium },
  emptyText: { color: COLORS.grey },
});
