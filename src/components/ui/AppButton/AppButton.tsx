import { StyledButton, StyledChildrenWrapper } from './AppButton.styled';
import { Counter } from './Counter';

import { ButtonSizes, ButtonVariants } from '@components/ui/constants';

export type AppButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
	$size?: ButtonSizes;
	$variant?: ButtonVariants;
	$counter?: number;
};

export const AppButton = ({ children, $counter, $variant, ...defaultProps }: AppButtonProps) => {
	return (
		<StyledButton $variant={$variant} {...defaultProps}>
			<StyledChildrenWrapper>
				{children}
				<Counter $counter={$counter} $variant={$variant} />
			</StyledChildrenWrapper>
		</StyledButton>
	);
};
