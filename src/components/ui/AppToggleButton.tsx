import styled, { css } from 'styled-components';

type AppToggleButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
	$active: boolean;
	$disabled: boolean;
};

const ToggleButton = styled.button<AppToggleButtonProps>`
	width: 100%;
	height: 32px;

	display: flex;
	align-items: center;
	justify-content: center;

	font-size: 14px;
	font-weight: 700;

	${({ $active, theme }) =>
		$active &&
		css`
			border-radius: 5px;
			background-color: ${theme.solidColors.white};
			box-shadow: 0px 2px 4px 0px #00000008;
		`}

	${({ $disabled, theme }) =>
		$disabled &&
		css`
			color: ${theme.solidColors.lightGrey};
			opacity: 0.2;
			cursor: default;
		`}
`;

const AppToggleButton = ({
	children,
	$disabled,
	$active,
	...defaultProps
}: AppToggleButtonProps) => {
	return (
		<ToggleButton $disabled={$disabled} disabled={$disabled} $active={$active} {...defaultProps}>
			{children}
		</ToggleButton>
	);
};

export default AppToggleButton;
