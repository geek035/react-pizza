import { ButtonSizes } from './button-sizes.style';
import { ButtonVariants } from './button-variants.style';
import StyledButton from './styled-button.styles';

export type AppButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
	$size?: ButtonSizes;
	$variant?: ButtonVariants;
};

const AppButton = ({ children, ...defaultProps }: AppButtonProps) => {
	return <StyledButton {...defaultProps}>{children}</StyledButton>;
};

export default AppButton;
