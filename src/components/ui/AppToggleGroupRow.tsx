import styled from 'styled-components';

type AppToggleGroupRowProps = React.HTMLAttributes<HTMLUListElement> & {};

const ToggleGroupRow = styled.ul`
	display: flex;
	flex-wrap: wrap;
	gap: 6px;

	width: 100%;

	@media screen and (min-width: 760px) {
		flex-wrap: nowrap;
	}
`;

const StyledListItem = styled.li`
	width: 100%;
`;

const AppToggleGroupRow = ({ children, ...defaultProps }: AppToggleGroupRowProps) => {
	const rowItems =
		children instanceof Array
			? children.map((child) => <StyledListItem>{child}</StyledListItem>)
			: children;

	return <ToggleGroupRow {...defaultProps}>{rowItems}</ToggleGroupRow>;
};

export default AppToggleGroupRow;
