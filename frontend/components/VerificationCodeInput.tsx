import React from 'react';
import { StyleSheet, Text, View, Alert } from 'react-native';
import { CodeField, Cursor, useBlurOnFulfill, useClearByFocusCell } from 'react-native-confirmation-code-field';

const CELL_COUNT = 6;

export type VerificationCodeInputProps = {
  value: string;
  onChange: (code: string) => void;
  onSubmitCode?: (code: string) => void;
};

const VerificationCodeInput: React.FC<VerificationCodeInputProps> = ({ value, onChange, onSubmitCode }) => {
  const ref = useBlurOnFulfill({ value, cellCount: CELL_COUNT });
  const [props, getCellOnLayoutHandler] = useClearByFocusCell({ value, setValue: onChange });

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Entrez le code reçu par email</Text>

      <CodeField
        ref={ref}
        {...props}
        value={value}
        onChangeText={(text) => {
          onChange(text);
          if (text.length === CELL_COUNT && onSubmitCode) {
            onSubmitCode(text);
          }
        }}
        cellCount={CELL_COUNT}
        rootStyle={styles.codeFieldRoot}
        keyboardType="number-pad"
        textContentType="oneTimeCode"
        renderCell={({ index, symbol, isFocused }) => (
          <View
            key={index}
            style={[styles.cell, isFocused && styles.focusCell]}
            onLayout={getCellOnLayoutHandler(index)}>
            <Text style={styles.cellText}>
              {symbol || (isFocused ? <Cursor /> : null)}
            </Text>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 30,
    marginTop: 40,
  },
  label: {
    fontSize: 18,
    marginBottom: 20,
    color: '#1E5128',
    textAlign: 'center',
    fontWeight: '500',
  },
  codeFieldRoot: {
    justifyContent: 'center',
  },
  cell: {
    width: 45,
    height: 55,
    lineHeight: 55,
    fontSize: 24,
    borderWidth: 2,
    borderColor: '#ccc',
    textAlign: 'center',
    borderRadius: 8,
    marginHorizontal: 5,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  cellText: {
    fontSize: 24,
    color: '#333',
  },
  focusCell: {
    borderColor: '#1E5128',
  },
});

export default VerificationCodeInput;
