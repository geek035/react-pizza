import { StyledToggleButton, StyledToggleButtonProps } from './toggle-button.styles';

export type AppToggleButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
	StyledToggleButtonProps & {
		value: unknown;
	};

const AppToggleButton = ({ children, value, $disabled, ...defaultProps }: AppToggleButtonProps) => {
	return (
		<StyledToggleButton disabled={$disabled} $disabled={$disabled} {...defaultProps}>
			{children}
		</StyledToggleButton>
	);
};

export default AppToggleButton;
