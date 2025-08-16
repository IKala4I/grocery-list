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
  Text,
} from "@gluestack-ui/themed";
import { EditIcon, TrashIcon } from "@gluestack-ui/themed";
import type { Item } from "../../types/item";
import { useItemRow } from "./useItemRow";
import { SPACING, COLORS } from "../../theme/theme";
import { ItemRowForm } from "./ItemRowForm";

type Props = {
  item: Item;
};

export function ItemRow({ item }: Props) {
  const {
    isEditing,
    startEditing,
    saveSuccess,
    toggleBought,
    deleteItem,
    error,
  } = useItemRow(item);

  return (
    <>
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
          <ItemRowForm item={item} onSaved={saveSuccess} />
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
        {!isEditing && (
          <Button
            onPress={deleteItem}
            style={styles.deleteButton}
            accessibilityLabel="Delete"
          >
            <ButtonIcon as={TrashIcon} />
          </Button>
        )}
      </HStack>
      {!!error && <Text style={styles.errorText}>{error}</Text>}
    </>
  );
}

const styles = StyleSheet.create({
  row: { alignItems: "center" },
  title: { flex: 1, marginLeft: SPACING.small, marginRight: SPACING.small },
  titleBought: { textDecorationLine: "line-through" },
  amountText: { width: 80, textAlign: "center", marginRight: SPACING.small },
  deleteButton: { marginLeft: SPACING.small },
  errorText: { color: COLORS.error, marginLeft: SPACING.small },
});
