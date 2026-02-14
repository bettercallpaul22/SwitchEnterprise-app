import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';
import {
  componentStyles,
  theme,
  getButtonStyles,
  getTextStyles,
  getInputStyles,
} from '../styles';

const DesignSystemDemo = () => {
  const [inputValue, setInputValue] = useState('');
  const [focusedInput, setFocusedInput] = useState(false);
  const [errorInput, setErrorInput] = useState(false);

  const handleButtonPress = (type: string) => {
    Alert.alert('Button Pressed', `You pressed the ${type} button`);
  };

  const handleInputFocus = () => {
    setFocusedInput(true);
    setErrorInput(false);
  };

  const handleInputBlur = () => {
    setFocusedInput(false);
  };

  const handleInputSubmit = () => {
    if (inputValue.length < 3) {
      setErrorInput(true);
    } else {
      setErrorInput(false);
      Alert.alert('Input Submitted', `You entered: ${inputValue}`);
    }
  };

  return (
    <ScrollView style={componentStyles.container} contentContainerStyle={styles.scrollContent}>
      {/* Typography Section */}
      <View style={styles.section}>
        <Text style={componentStyles.textHeading}>Typography</Text>
        
        <Text style={componentStyles.textHeading}>Heading 1</Text>
        <Text style={componentStyles.textSubheading}>Heading 2</Text>
        <Text style={componentStyles.textTitle}>Title</Text>
        <Text style={componentStyles.textBody}>Body text - regular paragraph text</Text>
        <Text style={componentStyles.textBodySmall}>Small text - for captions and descriptions</Text>
        <Text style={componentStyles.textCaption}>Caption text - for helper text and labels</Text>
        <Text style={componentStyles.textMuted}>Muted text - for secondary information</Text>
      </View>

      {/* Spacing Section */}
      <View style={styles.section}>
        <Text style={componentStyles.textHeading}>Spacing</Text>
        
        <View style={styles.spacingDemo}>
          <View style={[styles.spacingBox, { margin: theme.spacing.xs }]} />
          <Text style={componentStyles.textCaption}>xs: {theme.spacing.xs}px</Text>
        </View>
        
        <View style={styles.spacingDemo}>
          <View style={[styles.spacingBox, { margin: theme.spacing.sm }]} />
          <Text style={componentStyles.textCaption}>sm: {theme.spacing.sm}px</Text>
        </View>
        
        <View style={styles.spacingDemo}>
          <View style={[styles.spacingBox, { margin: theme.spacing.md }]} />
          <Text style={componentStyles.textCaption}>md: {theme.spacing.md}px</Text>
        </View>
        
        <View style={styles.spacingDemo}>
          <View style={[styles.spacingBox, { margin: theme.spacing.lg }]} />
          <Text style={componentStyles.textCaption}>lg: {theme.spacing.lg}px</Text>
        </View>
        
        <View style={styles.spacingDemo}>
          <View style={[styles.spacingBox, { margin: theme.spacing.xl }]} />
          <Text style={componentStyles.textCaption}>xl: {theme.spacing.xl}px</Text>
        </View>
      </View>

      {/* Colors Section */}
      <View style={styles.section}>
        <Text style={componentStyles.textHeading}>Colors</Text>
        
        <View style={styles.colorRow}>
          <View style={[styles.colorBox, { backgroundColor: theme.colors.primary[500] }]} />
          <Text style={componentStyles.textCaption}>Primary</Text>
        </View>
        
        <View style={styles.colorRow}>
          <View style={[styles.colorBox, { backgroundColor: theme.colors.secondary[500] }]} />
          <Text style={componentStyles.textCaption}>Secondary</Text>
        </View>
        
        <View style={styles.colorRow}>
          <View style={[styles.colorBox, { backgroundColor: theme.colors.accent.success }]} />
          <Text style={componentStyles.textCaption}>Success</Text>
        </View>
        
        <View style={styles.colorRow}>
          <View style={[styles.colorBox, { backgroundColor: theme.colors.accent.warning }]} />
          <Text style={componentStyles.textCaption}>Warning</Text>
        </View>
        
        <View style={styles.colorRow}>
          <View style={[styles.colorBox, { backgroundColor: theme.colors.accent.error }]} />
          <Text style={componentStyles.textCaption}>Error</Text>
        </View>
      </View>

      {/* Buttons Section */}
      <View style={styles.section}>
        <Text style={componentStyles.textHeading}>Buttons</Text>
        
        <TouchableOpacity
          style={getButtonStyles('primary', 'medium')}
          onPress={() => handleButtonPress('primary')}
        >
          <Text style={getTextStyles('inverse')}>Primary Button</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={getButtonStyles('secondary', 'medium')}
          onPress={() => handleButtonPress('secondary')}
        >
          <Text style={getTextStyles('body')}>Secondary Button</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={getButtonStyles('ghost', 'medium')}
          onPress={() => handleButtonPress('ghost')}
        >
          <Text style={getTextStyles('body')}>Ghost Button</Text>
        </TouchableOpacity>
        
        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={getButtonStyles('primary', 'small')}
            onPress={() => handleButtonPress('small')}
          >
            <Text style={getTextStyles('inverse')}>Small</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={getButtonStyles('primary', 'large')}
            onPress={() => handleButtonPress('large')}
          >
            <Text style={getTextStyles('inverse')}>Large</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Inputs Section */}
      <View style={styles.section}>
        <Text style={componentStyles.textHeading}>Inputs</Text>
        
        <TextInput
          style={getInputStyles('default')}
          placeholder="Default input"
          value={inputValue}
          onChangeText={setInputValue}
          onFocus={handleInputFocus}
          onBlur={handleInputBlur}
          onSubmitEditing={handleInputSubmit}
        />
        
        <TextInput
          style={getInputStyles(focusedInput ? 'focused' : 'default')}
          placeholder="Focused input"
          onFocus={handleInputFocus}
          onBlur={handleInputBlur}
        />
        
        <TextInput
          style={getInputStyles(errorInput ? 'error' : 'default')}
          placeholder="Input with error"
          value={inputValue}
          onChangeText={(text) => {
            setInputValue(text);
            setErrorInput(false);
          }}
          onFocus={handleInputFocus}
          onBlur={handleInputBlur}
          onSubmitEditing={handleInputSubmit}
        />
      </View>

      {/* Cards Section */}
      <View style={styles.section}>
        <Text style={componentStyles.textHeading}>Cards</Text>
        
        <View style={componentStyles.card}>
          <Text style={componentStyles.textTitle}>Regular Card</Text>
          <Text style={componentStyles.textBody}>This is a standard card with medium shadow.</Text>
        </View>
        
        <View style={[componentStyles.card, componentStyles.cardElevated, { marginTop: theme.spacing.md }]}>
          <Text style={componentStyles.textTitle}>Elevated Card</Text>
          <Text style={componentStyles.textBody}>This card has a larger shadow for more emphasis.</Text>
        </View>
      </View>

      {/* Badges Section */}
      <View style={styles.section}>
        <Text style={componentStyles.textHeading}>Badges</Text>
        
        <View style={componentStyles.badge}>
          <Text style={componentStyles.textCaption}>Default Badge</Text>
        </View>
        
        <View style={[componentStyles.badgeSuccess, { marginTop: theme.spacing.sm }]}>
          <Text style={componentStyles.textCaption}>Success</Text>
        </View>
        
        <View style={[componentStyles.badgeWarning, { marginTop: theme.spacing.sm }]}>
          <Text style={componentStyles.textCaption}>Warning</Text>
        </View>
        
        <View style={[componentStyles.badgeError, { marginTop: theme.spacing.sm }]}>
          <Text style={componentStyles.textCaption}>Error</Text>
        </View>
      </View>

      {/* Dividers Section */}
      <View style={styles.section}>
        <Text style={componentStyles.textHeading}>Dividers</Text>
        
        <View style={componentStyles.divider} />
        <Text style={componentStyles.textBody}>Horizontal Divider</Text>
        
        <View style={styles.dividerRow}>
          <Text style={componentStyles.textBody}>Left</Text>
          <View style={componentStyles.dividerVertical} />
          <Text style={componentStyles.textBody}>Right</Text>
        </View>
      </View>

      {/* Shadows Section */}
      <View style={styles.section}>
        <Text style={componentStyles.textHeading}>Shadows</Text>
        
        <View style={[styles.shadowDemo, theme.shadows.sm]}>
          <Text style={componentStyles.textCaption}>Small Shadow</Text>
        </View>
        
        <View style={[styles.shadowDemo, theme.shadows.md, { marginTop: theme.spacing.md }]}>
          <Text style={componentStyles.textCaption}>Medium Shadow</Text>
        </View>
        
        <View style={[styles.shadowDemo, theme.shadows.lg, { marginTop: theme.spacing.md }]}>
          <Text style={componentStyles.textCaption}>Large Shadow</Text>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollContent: {
    padding: theme.spacing.lg,
  },
  section: {
    marginBottom: theme.spacing.xl,
  },
  spacingDemo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  spacingBox: {
    width: 20,
    height: 20,
    backgroundColor: theme.colors.primary[500],
    borderRadius: theme.borderRadius.md,
  },
  colorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  colorBox: {
    width: 24,
    height: 24,
    borderRadius: theme.borderRadius.md,
    marginRight: theme.spacing.sm,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: theme.spacing.md,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: theme.spacing.md,
  },
  shadowDemo: {
    backgroundColor: theme.colors.semantic.surface,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    alignItems: 'center',
  },
});

export default DesignSystemDemo;