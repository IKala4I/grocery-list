import React from "react";
import { StyleSheet } from "react-native";
import {
  HStack,
  VStack,
  Input,
  InputField,
  Button,
  ButtonIcon,
  Text,
} from "@gluestack-ui/themed";
import { CheckIcon as GSCheckIcon } from "@gluestack-ui/themed";
import type { Item } from "../../../types/item";
import { SPACING, COLORS } from "../../../theme/theme";
import { useItemRowForm } from "./useItemRowForm";

type Props = {
  item: Item;
  onSaved: () => void;
};

export function ItemRowForm({ item, onSaved }: Props) {
  const {
    title,
    amount,
    onChangeTitle,
    onChangeAmount,
    saveEdits,
    isSaving,
    error,
  } = useItemRowForm(item, onSaved);

  return (
    <VStack style={styles.container}>
      <HStack>
        <Input style={styles.editTitleInput}>
          <InputField value={title} onChangeText={onChangeTitle} />
        </Input>
        <Input style={styles.editAmountInput}>
          <InputField
            keyboardType="numeric"
            value={amount}
            onChangeText={onChangeAmount}
          />
        </Input>
        <Button
          onPress={saveEdits}
          accessibilityLabel="Save"
          isDisabled={isSaving}
        >
          <ButtonIcon as={GSCheckIcon} />
        </Button>
      </HStack>
      {!!error && <Text style={styles.errorText}>{error}</Text>}
    </VStack>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  editTitleInput: {
    flex: 1,
    marginLeft: SPACING.small,
    marginRight: SPACING.small,
  },
  editAmountInput: { width: 80, marginRight: SPACING.small },
  errorText: {
    color: COLORS.error,
    marginLeft: SPACING.small,
    marginTop: SPACING.xSmall,
  },
});
