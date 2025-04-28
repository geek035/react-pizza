import AppButton, { AppButtonProps } from './AppButton/AppButton';
import styled, { css } from 'styled-components';

import { ColorRoles } from '@utils/styles/theme';

type AppCounterButtonProps = AppButtonProps & {
	counter?: number;
};

type CounterProps = {
	$variant: ColorRoles;
	counter?: number;
};

const StyledCounter = styled.div<AppCounterButtonProps>`
	height: 22px;
	min-width: 22px;

	display: flex;
	align-items: center;
	justify-content: center;

	border-radius: ${({ counter }) => (counter >= 100 ? '15px' : '50%')};
	padding: 3px;

	${({ $variant, theme }) => {
		switch ($variant) {
			case 'secondary':
				return css`
					color: ${theme.solidColors.white};
					background-color: ${theme.colorsThemes.primary.default};
				`;

			case 'accent':
				return css`
					color: ${theme.colorsThemes.accent.default};
					background-color: ${theme.solidColors.white};
				`;

			case 'muted':
				return css`
					color: ${theme.colorsThemes.muted.default};
					border: 1px solid ${theme.colorsThemes.muted.default};
				`;

			default:
				return css`
					color: ${theme.colorsThemes.secondary.default};
					background-color: ${theme.solidColors.white};
				`;
		}
	}}
`;

const Counter = ({ $variant, counter }: CounterProps) =>
	!!counter ? (
		<StyledCounter counter={counter} $variant={$variant}>
			{counter}
		</StyledCounter>
	) : null;

const ChildrenWrapper = styled.span`
	display: flex;
	align-items: center;
	gap: 4px;
`;

const AppCounterButton = ({
	children,
	counter,
	$variant,
	$size,
	...defaultProps
}: AppCounterButtonProps) => {
	return (
		<AppButton $variant={$variant} $size={$size} {...defaultProps}>
			<ChildrenWrapper>
				{children}
				<Counter counter={counter} $variant={$variant} />
			</ChildrenWrapper>
		</AppButton>
	);
};

export default AppCounterButton;
