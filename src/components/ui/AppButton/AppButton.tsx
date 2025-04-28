import Counter from './Counter/Counter';
import { ButtonSizes } from './button-sizes.style';
import { ButtonVariants } from './button-variants.style';
import { ChildrenWrapper, StyledButton } from './button.styles';

export type AppButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
	$size?: ButtonSizes;
	$variant?: ButtonVariants;
	$counter?: number;
};

const AppButton = ({ children, $counter, $variant, ...defaultProps }: AppButtonProps) => {
	return (
		<StyledButton $variant={$variant} {...defaultProps}>
			<ChildrenWrapper>
				{children}
				<Counter $counter={$counter} $variant={$variant} />
			</ChildrenWrapper>
		</StyledButton>
	);
};

export default AppButton;
