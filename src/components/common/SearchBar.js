import React, { useCallback, useRef, useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import PropTypes from 'prop-types';

import { COLORS } from '../../theme';
import { SEARCH_PLACEHOLDER } from '../../constants/app';

export function SearchBar({
  value,
  onChangeText,
  onSubmit,
  placeholder = SEARCH_PLACEHOLDER,
  autoFocus = false,
  style,
}) {
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef(null);

  const handleClear = useCallback(() => {
    onChangeText('');
    inputRef.current?.focus();
  }, [onChangeText]);

  return (
    <View
      style={[
        {
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: COLORS.card,
          borderWidth: 1,
          borderColor: isFocused ? COLORS.blue : COLORS.line,
          borderRadius: 12,
          paddingHorizontal: 18,
          paddingVertical: 2,
          minHeight: 44,
          gap: 8,
          transition: 'border-color 0.2s ease',
        },
        style,
      ]}
    >
      <Text style={{ color: COLORS.muted, fontSize: 16 }}>⌕</Text>
      <TextInput
        ref={inputRef}
        value={value}
        onChangeText={onChangeText}
        onSubmitEditing={onSubmit}
        placeholder={placeholder}
        placeholderTextColor="#9AA3B8"
        autoFocus={autoFocus}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        returnKeyType="search"
        style={{
          flex: 1,
          fontSize: 15,
          color: COLORS.text,
          paddingVertical: 10,
          outlineStyle: 'none',
          outlineWidth: 0,
        }}
        accessibilityLabel={placeholder}
      />
      {value ? (
        <TouchableOpacity
          onPress={handleClear}
          accessibilityRole="button"
          accessibilityLabel="Clear search"
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Text style={{ color: COLORS.muted, fontSize: 16, fontWeight: '700' }}>✕</Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

SearchBar.propTypes = {
  value: PropTypes.string.isRequired,
  onChangeText: PropTypes.func.isRequired,
  onSubmit: PropTypes.func,
  placeholder: PropTypes.string,
  autoFocus: PropTypes.bool,
  style: PropTypes.object,
};