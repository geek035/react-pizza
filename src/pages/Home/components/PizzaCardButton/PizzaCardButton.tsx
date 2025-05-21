import { useState } from 'react';

import { AppButton, AppButtonProps } from '@components/ui/AppButton';
import { ButtonVariants } from '@components/ui/constants';

type PizzaCardButtonProps = Omit<AppButtonProps, '$variant'>;

export const PizzaCardButton = ({ children, ...defaultProps }: PizzaCardButtonProps) => {
	const [buttonVariant, setButtonVariant] = useState<ButtonVariants>('secondary');

	return (
		<AppButton
			$variant={buttonVariant}
			{...defaultProps}
			onMouseEnter={() => setButtonVariant('primary')}
			onMouseLeave={() => setButtonVariant('secondary')}
		>
			{children}
		</AppButton>
	);
};
