import { Group, Line, Rect } from "react-konva";
import { cubePoly, faceColors, VP } from "../perspective";

export default function Cube({
	cube,
	selected,
	mode,
	onDragStart,
	onDragMove,
	onDragEnd,
	onClick,
}) {
	// Calculate cube polygon points and face colors based on cube position and size
	const cubePoints = cubePoly(cube.x, cube.y, cube.sz);
	const faceColorsData = faceColors(cube.x);

	// Determine if the cube is positioned to the right or left of the viewpoint
	const isRightOfViewpoint = cube.x > VP.x + 20;
	const isLeftOfViewpoint = cube.x < VP.x - 20;

	// Helper function to create face properties for Line components
	const createFaceProps = (fill, stroke, points) => ({
		points,
		fill,
		stroke,
		strokeWidth: 1.5,
		closed: true,
		opacity: 0.93,
		listening: false,
	});

	// Helper function to flatten point objects into array of coordinates
	const flattenPoints = (arr) => arr.flatMap((pt) => [pt.x, pt.y]);

	// Determine if the cube is draggable and set cursor style based on mode
	const isDraggable = mode === "move";
	const cursorStyle =
		mode === "delete" ? "not-allowed" : mode === "move" ? "grab" : "default";

	const handleClick = (e) => {
		e.cancelBubble = true;
		onClick?.(e);
	};

	return (
		<Group
			draggable={isDraggable}
			onDragStart={onDragStart}
			onDragMove={onDragMove}
			onDragEnd={onDragEnd}
			onClick={handleClick}
			onTap={handleClick}
			x={0}
			y={0}
			cursor={cursorStyle}
		>
			{/* Render faces based on whether the cube is above or below the viewpoint */}
			{!cubePoints.above ? (
				<>
					{/* Top face */}
					<Line
						{...createFaceProps(
							faceColorsData.top.fill,
							faceColorsData.top.stroke,
							flattenPoints([
								cubePoints.FTL,
								cubePoints.FTR,
								cubePoints.RTL,
								cubePoints.LTR,
							]),
						)}
					/>
					{/* Side face (right or left depending on position) */}
					{!isRightOfViewpoint && (
						<Line
							{...createFaceProps(
								faceColorsData.side.fill,
								faceColorsData.side.stroke,
								flattenPoints([
									cubePoints.FTR,
									cubePoints.RTL,
									cubePoints.RBL,
									cubePoints.FBR,
								]),
							)}
						/>
					)}
					{isRightOfViewpoint && (
						<Line
							{...createFaceProps(
								faceColorsData.side.fill,
								faceColorsData.side.stroke,
								flattenPoints([
									cubePoints.FTL,
									cubePoints.LTR,
									cubePoints.LBR,
									cubePoints.FBL,
								]),
							)}
						/>
					)}
					{/* Front face with thicker stroke */}
					<Line
						{...createFaceProps(
							faceColorsData.front.fill,
							faceColorsData.front.stroke,
							flattenPoints([
								cubePoints.FTL,
								cubePoints.FTR,
								cubePoints.FBR,
								cubePoints.FBL,
							]),
						)}
						strokeWidth={2}
					/>
				</>
			) : (
				<>
					{/* Front face with thicker stroke */}
					<Line
						{...createFaceProps(
							faceColorsData.front.fill,
							faceColorsData.front.stroke,
							flattenPoints([
								cubePoints.FTL,
								cubePoints.FTR,
								cubePoints.FBR,
								cubePoints.FBL,
							]),
						)}
						strokeWidth={2}
					/>
					{/* Side face (right or left depending on position) */}
					{!isRightOfViewpoint && (
						<Line
							{...createFaceProps(
								faceColorsData.side.fill,
								faceColorsData.side.stroke,
								flattenPoints([
									cubePoints.FTR,
									cubePoints.RTL,
									cubePoints.RBL,
									cubePoints.FBR,
								]),
							)}
						/>
					)}
					{isRightOfViewpoint && (
						<Line
							{...createFaceProps(
								faceColorsData.side.fill,
								faceColorsData.side.stroke,
								flattenPoints([
									cubePoints.FTL,
									cubePoints.LTR,
									cubePoints.LBR,
									cubePoints.FBL,
								]),
							)}
						/>
					)}
					{/* Bottom face */}
					<Line
						{...createFaceProps(
							faceColorsData.bottom.fill,
							faceColorsData.bottom.stroke,
							flattenPoints([
								cubePoints.FBL,
								cubePoints.FBR,
								cubePoints.RBL,
								cubePoints.LBR,
							]),
						)}
					/>
				</>
			)}

			{/* Selection highlight rectangle */}
			{selected && (
				<Rect
					x={cube.x - cube.sz / 2 - 5}
					y={cubePoints.minY - 5}
					width={cube.sz + 10}
					height={cubePoints.maxY - cubePoints.minY + 10}
					fill="transparent"
					stroke="#f59e0b"
					strokeWidth={1.5}
					dash={[5, 3]}
					cornerRadius={4}
					listening={false}
				/>
			)}
		</Group>
	);
}
