import { StyleSheet } from 'react-native';
import { theme } from './theme';

// Common component styles
export const componentStyles = StyleSheet.create({
  // Container styles
  container: {
    flex: 1,
    backgroundColor: theme.colors.semantic.background,
  },
  
  safeAreaContainer: {
    flex: 1,
    backgroundColor: theme.colors.semantic.background,
    paddingHorizontal: theme.spacing.sm,
    paddingTop: theme.spacing.lg,
  },
  
  // Card styles
  card: {
    backgroundColor: theme.colors.semantic.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.lg,
    ...theme.shadows.md,
  },
  
  cardElevated: {
    backgroundColor: theme.colors.semantic.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.lg,
    ...theme.shadows.lg,
  },
  
  // Button styles
  buttonPrimary: {
    backgroundColor: theme.colors.primary[500],
    borderRadius: theme.borderRadius.md,
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
    ...theme.shadows.sm,
  },
  
  buttonSecondary: {
    backgroundColor: theme.colors.secondary[100],
    borderRadius: theme.borderRadius.md,
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: theme.colors.secondary[300],
  },
  
  buttonGhost: {
    backgroundColor: 'transparent',
    borderRadius: theme.borderRadius.md,
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  buttonSmall: {
    backgroundColor: theme.colors.primary[500],
    borderRadius: theme.borderRadius.sm,
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  buttonLarge: {
    backgroundColor: theme.colors.primary[500],
    borderRadius: theme.borderRadius.md,
    paddingVertical: theme.spacing.lg,
    paddingHorizontal: theme.spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
    ...theme.shadows.md,
  },
  
  // Text styles
  textHeading: {
    fontSize: theme.typography.sizes.xxxl,
    fontWeight: '800' as const,
    color: theme.colors.semantic.text.primary,
    lineHeight: theme.typography.lineHeights.xxxl,
  },
  
  textSubheading: {
    fontSize: theme.typography.sizes.xxl,
    fontWeight: '600' as const,
    color: theme.colors.semantic.text.primary,
    lineHeight: theme.typography.lineHeights.xxl,
  },
  
  textTitle: {
    fontSize: theme.typography.sizes.xl,
    fontWeight: '600' as const,
    color: theme.colors.semantic.text.primary,
    lineHeight: theme.typography.lineHeights.xl,
  },
  
  textBody: {
    fontSize: theme.typography.sizes.md,
    fontWeight: '400' as const,
    color: theme.colors.semantic.text.primary,
    lineHeight: theme.typography.lineHeights.md,
  },
  
  textBodySmall: {
    fontSize: theme.typography.sizes.sm,
    fontWeight: '400' as const,
    color: theme.colors.semantic.text.primary,
    lineHeight: theme.typography.lineHeights.sm,
  },
  
  textCaption: {
    fontSize: theme.typography.sizes.xs,
    fontWeight: '400' as const,
    color: theme.colors.semantic.text.secondary,
    lineHeight: theme.typography.lineHeights.xs,
  },
  
  textMuted: {
    fontSize: theme.typography.sizes.md,
    fontWeight: '400' as const,
    color: theme.colors.semantic.text.muted,
    lineHeight: theme.typography.lineHeights.md,
  },
  
  textInverse: {
    fontSize: theme.typography.sizes.md,
    fontWeight: '400' as const,
    color: theme.colors.semantic.text.inverse,
    lineHeight: theme.typography.lineHeights.md,
  },
  
  // Input styles
  input: {
    backgroundColor: theme.colors.semantic.surface,
    borderRadius: theme.borderRadius.md,
    borderWidth: 1,
    borderColor: theme.colors.semantic.border,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.md,
    fontSize: theme.typography.sizes.md,
    color: theme.colors.semantic.text.primary,
    ...theme.shadows.sm,
  },
  
  inputFocused: {
    backgroundColor: theme.colors.semantic.surface,
    borderRadius: theme.borderRadius.md,
    borderWidth: 2,
    borderColor: theme.colors.primary[500],
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.md,
    fontSize: theme.typography.sizes.md,
    color: theme.colors.semantic.text.primary,
    ...theme.shadows.md,
  },
  
  inputError: {
    backgroundColor: theme.colors.semantic.surface,
    borderRadius: theme.borderRadius.md,
    borderWidth: 2,
    borderColor: theme.colors.accent.error,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.md,
    fontSize: theme.typography.sizes.md,
    color: theme.colors.semantic.text.primary,
    ...theme.shadows.sm,
  },
  
  // List item styles
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    backgroundColor: theme.colors.semantic.surface,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.semantic.border,
  },
  
  listItemPressed: {
    backgroundColor: theme.colors.secondary[50],
  },
  
  // Badge styles
  badge: {
    backgroundColor: theme.colors.primary[100],
    borderRadius: theme.borderRadius.full,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  badgeSuccess: {
    backgroundColor: theme.colors.accent.success,
    borderRadius: theme.borderRadius.full,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  badgeWarning: {
    backgroundColor: theme.colors.accent.warning,
    borderRadius: theme.borderRadius.full,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  badgeError: {
    backgroundColor: theme.colors.accent.error,
    borderRadius: theme.borderRadius.full,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  // Divider styles
  divider: {
    height: 1,
    backgroundColor: theme.colors.semantic.border,
    marginVertical: theme.spacing.md,
  },
  
  dividerVertical: {
    width: 1,
    backgroundColor: theme.colors.semantic.border,
    marginHorizontal: theme.spacing.md,
  },
  
  // Icon button styles
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: theme.borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.secondary[100],
  },
  
  iconButtonPrimary: {
    width: 40,
    height: 40,
    borderRadius: theme.borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.primary[500],
  },
  
  iconButtonGhost: {
    width: 40,
    height: 40,
    borderRadius: theme.borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  
  // Floating action button
  fab: {
    position: 'absolute',
    right: theme.spacing.lg,
    bottom: theme.spacing.lg,
    width: 56,
    height: 56,
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.primary[500],
    alignItems: 'center',
    justifyContent: 'center',
    ...theme.shadows.lg,
    zIndex: theme.zIndex.floating,
  },
  
  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: theme.colors.semantic.overlay,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.lg,
  },
  
  modalContent: {
    backgroundColor: theme.colors.semantic.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.lg,
    width: '100%',
    maxWidth: 400,
    ...theme.shadows.xl,
    zIndex: theme.zIndex.modal,
  },
  
  // Toast styles
  toastContainer: {
    position: 'absolute',
    bottom: theme.spacing.xl,
    left: theme.spacing.lg,
    right: theme.spacing.lg,
    zIndex: theme.zIndex.toast,
  },
  
  toast: {
    backgroundColor: theme.colors.semantic.surface,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    ...theme.shadows.md,
  },
  
  toastSuccess: {
    backgroundColor: theme.colors.accent.success,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
  },
  
  toastError: {
    backgroundColor: theme.colors.accent.error,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
  },
  
  // Loading styles
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colors.semantic.background,
  },
  
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: theme.colors.semantic.overlay,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: theme.zIndex.overlay,
  },
});

// Utility functions for dynamic styles
export const getButtonStyles = (variant: 'primary' | 'secondary' | 'ghost' = 'primary', size: 'small' | 'medium' | 'large' = 'medium') => {
  const baseStyle = variant === 'primary' ? componentStyles.buttonPrimary :
                   variant === 'secondary' ? componentStyles.buttonSecondary :
                   componentStyles.buttonGhost;
  
  const sizeStyle = size === 'small' ? componentStyles.buttonSmall :
                   size === 'large' ? componentStyles.buttonLarge :
                   componentStyles.buttonPrimary;
  
  return [baseStyle, sizeStyle];
};

export const getTextStyles = (variant: 'heading' | 'subheading' | 'title' | 'body' | 'bodySmall' | 'caption' | 'muted' | 'inverse' = 'body') => {
  return variant === 'heading' ? componentStyles.textHeading :
         variant === 'subheading' ? componentStyles.textSubheading :
         variant === 'title' ? componentStyles.textTitle :
         variant === 'bodySmall' ? componentStyles.textBodySmall :
         variant === 'caption' ? componentStyles.textCaption :
         variant === 'muted' ? componentStyles.textMuted :
         variant === 'inverse' ? componentStyles.textInverse :
         componentStyles.textBody;
};

export const getInputStyles = (state: 'default' | 'focused' | 'error' = 'default') => {
  return state === 'focused' ? componentStyles.inputFocused :
         state === 'error' ? componentStyles.inputError :
         componentStyles.input;
};

export default componentStyles;