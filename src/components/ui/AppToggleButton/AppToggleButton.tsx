import { StyledToggleButton, StyledToggleButtonProps } from './AppToggleButton.styled';

export type AppToggleButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
	StyledToggleButtonProps & {
		value: unknown;
	};

export const AppToggleButton = ({ children, value, $disabled, ...defaultProps }: AppToggleButtonProps) => {
	return (
		<StyledToggleButton disabled={$disabled} $disabled={$disabled} {...defaultProps}>
			{children}
		</StyledToggleButton>
	);
};