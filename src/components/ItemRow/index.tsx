import React from "react";
import { StyleSheet } from "react-native";
import {
  Checkbox,
  CheckboxIndicator,
  CheckboxIcon,
  CheckIcon,
  HStack,
  Button,
  ButtonIcon,
  Input,
  InputField,
  Text,
} from "@gluestack-ui/themed";
import {
  EditIcon,
  TrashIcon,
  CheckIcon as GSCheckIcon,
} from "@gluestack-ui/themed";
import type { Item } from "../../types/item";
import { useItemRow } from "./useItemRow";
import { SPACING } from "../../theme/theme";

type Props = {
  item: Item;
};

export function ItemRow({ item }: Props) {
  const {
    isEditing,
    title,
    amount,
    setTitle,
    setAmount,
    startEditing,
    saveEdits,
    toggleBought,
    deleteItem,
  } = useItemRow(item);

  return (
    <HStack style={styles.row}>
      {!isEditing && (
        <Checkbox
          value={String(item.id)}
          isChecked={item.bought}
          onChange={toggleBought}
          accessibilityLabel="Mark bought"
        >
          <CheckboxIndicator>
            <CheckboxIcon as={CheckIcon} />
          </CheckboxIndicator>
        </Checkbox>
      )}
      {isEditing ? (
        <>
          <Input style={styles.editTitleInput}>
            <InputField value={title} onChangeText={setTitle} />
          </Input>
          <Input style={styles.editAmountInput}>
            <InputField
              keyboardType="numeric"
              value={amount}
              onChangeText={setAmount}
            />
          </Input>
          <Button onPress={saveEdits} accessibilityLabel="Save">
            <ButtonIcon as={GSCheckIcon} />
          </Button>
        </>
      ) : (
        <>
          <Text style={[styles.title, item.bought && styles.titleBought]}>
            {item.title}
          </Text>
          <Text style={styles.amountText}>{item.amount}</Text>
          <Button onPress={startEditing} accessibilityLabel="Edit">
            <ButtonIcon as={EditIcon} />
          </Button>
        </>
      )}
      <Button
        onPress={deleteItem}
        style={styles.deleteButton}
        accessibilityLabel="Delete"
      >
        <ButtonIcon as={TrashIcon} />
      </Button>
    </HStack>
  );
}

const styles = StyleSheet.create({
  row: { alignItems: "center" },
  editTitleInput: {
    flex: 1,
    marginLeft: SPACING.small,
    marginRight: SPACING.small,
  },
  editAmountInput: { width: 80, marginRight: SPACING.small },
  title: { flex: 1, marginLeft: SPACING.small, marginRight: SPACING.small },
  titleBought: { textDecorationLine: "line-through" },
  amountText: { width: 80, textAlign: "center", marginRight: SPACING.small },
  deleteButton: { marginLeft: SPACING.small },
});
