import Counter from './Counter/Counter';
import { ButtonSizes } from './button-sizes.style';
import { ButtonVariants } from './button-variants.style';
import { StyledButton, StyledChildrenWrapper } from './button.styles';

export type AppButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
	$size?: ButtonSizes;
	$variant?: ButtonVariants;
	$counter?: number;
};

const AppButton = ({ children, $counter, $variant, ...defaultProps }: AppButtonProps) => {
	return (
		<StyledButton $variant={$variant} {...defaultProps}>
			<StyledChildrenWrapper>
				{children}
				<Counter $counter={$counter} $variant={$variant} />
			</StyledChildrenWrapper>
		</StyledButton>
	);
};

export default AppButton;
