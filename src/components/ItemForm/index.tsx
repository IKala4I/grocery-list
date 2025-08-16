import React from "react";
import { StyleSheet } from "react-native";
import {
  HStack,
  Input,
  InputField,
  Button,
  ButtonText,
  Text,
} from "@gluestack-ui/themed";
import { useItemForm } from "./useItemForm";
import { SPACING, COLORS } from "../../theme/theme";

export function ItemForm() {
  const {
    value,
    amount,
    onChangeTitle,
    onChangeAmount,
    onSubmit,
    isAdding,
    error,
  } = useItemForm();

  return (
    <>
      <HStack style={styles.root}>
        <Input style={styles.nameInput}>
          <InputField
            placeholder="Item name"
            value={value}
            onChangeText={onChangeTitle}
          />
        </Input>
        <Input style={styles.qtyInput}>
          <InputField
            keyboardType="numeric"
            placeholder="Qty"
            value={amount}
            onChangeText={onChangeAmount}
          />
        </Input>
        <Button onPress={onSubmit} isDisabled={isAdding}>
          <ButtonText>Add</ButtonText>
        </Button>
      </HStack>
      {!!error && <Text style={styles.errorText}>{error}</Text>}
    </>
  );
}

const styles = StyleSheet.create({
  root: { alignItems: "center", marginBottom: SPACING.large },
  nameInput: { flex: 1, marginRight: SPACING.small },
  qtyInput: { width: 100, marginRight: SPACING.small },
  errorText: { color: COLORS.error, marginBottom: SPACING.large },
});
