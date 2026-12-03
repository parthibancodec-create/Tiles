
import React, { useMemo, useRef, useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';

import {
  Stage,
  Layer,
  Image as KonvaImage,
  Line,
  Circle,
  Group,
  Rect,
} from 'react-konva';

import useImage from 'use-image';

import ImageOne from '../../assets/HomePageFour/ImageOne.png';

import WhiteMarble from '../../assets/Tiles/WhiteMarble.jpg';
import GreyStone from '../../assets/Tiles/GreyStone.jpg';
import BeigeCeramic from '../../assets/Tiles/BeigeCeramic.jpg';
import DarkMarble from '../../assets/Tiles/DarkMarble.jpg';

const CANVAS_WIDTH = 900;
const CANVAS_HEIGHT = 600;

const tileDesigns = [
  { name: 'White Marble', image: WhiteMarble },
  { name: 'Grey Stone', image: GreyStone },
  { name: 'Beige Ceramic', image: BeigeCeramic },
  { name: 'Dark Marble', image: DarkMarble },
];

const TilePattern = ({ points, tile, tileSize }) => {
  const [texture, textureStatus] = useImage(tile?.image);

  if (!texture || points.length < 6) {
    return null;
  }

  const patternScale = tileSize / Math.max(texture.width, texture.height);

  return (
    <Line
      points={points}
      closed
      fillPatternImage={texture}
      fillPatternRepeat="repeat"
      fillPatternScale={{
        x: patternScale,
        y: patternScale,
      }}
      fill="transparent"
      strokeEnabled={false}
      listening={false}
    />
  );
};

const ApplicationCustomizer = () => {
  const location = useLocation();

  const roomImage = location.state?.roomImage || ImageOne;

  const [room, imageStatus] = useImage(roomImage, 'anonymous');

  const containerRef = useRef(null);

  const [stageWidth, setStageWidth] = useState(CANVAS_WIDTH);

  const scale = stageWidth / CANVAS_WIDTH;

  const stageHeight = CANVAS_HEIGHT * scale;

  const [activeSurface, setActiveSurface] = useState('floor');

  const [selectedTile, setSelectedTile] = useState(tileDesigns[0]);

  const [tileSize, setTileSize] = useState(65);

  const [isDrawing, setIsDrawing] = useState(false);

  const [isEditing, setIsEditing] = useState(false);

  const [draftPoints, setDraftPoints] = useState([]);

  const [selectedPoint, setSelectedPoint] = useState(null);

  const [surfaces, setSurfaces] = useState({
    floor: {
      points: [],
      applied: false,
      tile: null,
      tileSize: 65,
    },
    wall: {
      points: [],
      applied: false,
      tile: null,
      tileSize: 65,
    },
  });

  // Responsive canvas sizing.
  useEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    const observer = new ResizeObserver((entries) => {
      const width = entries[0]?.contentRect.width;

      if (width) {
        setStageWidth(Math.min(width, CANVAS_WIDTH));
      }
    });

    observer.observe(container);

    return () => observer.disconnect();
  }, []);

  // Calculate room image dimensions.
  const imageLayout = useMemo(() => {
    if (!room) return null;

    const imageScale = Math.min(
      CANVAS_WIDTH / room.width,
      CANVAS_HEIGHT / room.height
    );

    const width = room.width * imageScale;
    const height = room.height * imageScale;

    return {
      x: (CANVAS_WIDTH - width) / 2,
      y: (CANVAS_HEIGHT - height) / 2,
      width,
      height,
    };
  }, [room]);

  const currentSurface = surfaces[activeSurface];

  // Change active surface.
  const changeSurface = (surface) => {
    setActiveSurface(surface);
    setDraftPoints([]);
    setIsDrawing(false);
    setIsEditing(false);
    setSelectedPoint(null);
  };

  // Start drawing a surface.
  const startDrawing = () => {
    setDraftPoints([]);
    setIsDrawing(true);
    setIsEditing(false);
    setSelectedPoint(null);
  };

  // Start editing existing polygon.
  const startEditing = () => {
    if (currentSurface.points.length < 6) {
      alert('Please draw an area first.');
      return;
    }

    setIsDrawing(false);
    setDraftPoints([]);
    setIsEditing(true);
  };


  const getCanvasPointer = (event) => {
  const stage = event.target.getStage();
  const pointer = stage?.getPointerPosition();

  if (!pointer) return null;

  return {
    x: pointer.x / scale,
    y: pointer.y / scale,
  };
};

const handleCanvasClick = (event) => {
  if (!isDrawing || !imageLayout) return;

  const stage = event.target.getStage();
  const pointer = stage?.getPointerPosition();

  if (!pointer) return;

  const x = pointer.x / scale;
  const y = pointer.y / scale;

  const isInsideImage =
    x >= imageLayout.x &&
    x <= imageLayout.x + imageLayout.width &&
    y >= imageLayout.y &&
    y <= imageLayout.y + imageLayout.height;

  if (!isInsideImage) return;

  setDraftPoints((prev) => [...prev, x, y]);
};

const finishDrawing = () => {
  if (draftPoints.length < 6) {
    alert('Please select at least 3 points.');
    return;
  }

  setSurfaces((prev) => ({
    ...prev,
    [activeSurface]: {
      ...prev[activeSurface],
      points: [...draftPoints],
      applied: true,
      tile: selectedTile,
      tileSize,
    },
  }));

  setDraftPoints([]);
  setIsDrawing(false);
  setIsEditing(false);
};

  // Apply selected PNG tile.
  const applyTile = () => {
    if (currentSurface.points.length < 6) {
      alert('Please draw the floor or wall area first.');
      return;
    }

    setSurfaces((prev) => ({
      ...prev,
      [activeSurface]: {
        ...prev[activeSurface],
        applied: true,
        tile: selectedTile,
        tileSize,
      },
    }));

    setIsEditing(false);
    setSelectedPoint(null);
  };

  // Reset current surface.
  const resetSurface = () => {
    setDraftPoints([]);
    setIsDrawing(false);
    setIsEditing(false);
    setSelectedPoint(null);

    setSurfaces((prev) => ({
      ...prev,
      [activeSurface]: {
        points: [],
        applied: false,
        tile: null,
        tileSize: 65,
      },
    }));

    setTileSize(65);
  };

  // Update one polygon point while editing.
  const handlePointDrag = (index, event) => {
    const x = event.target.x();
    const y = event.target.y();

    setSurfaces((prev) => {
      const points = [...prev[activeSurface].points];

      points[index] = x;
      points[index + 1] = y;

      return {
        ...prev,
        [activeSurface]: {
          ...prev[activeSurface],
          points,
          applied: false,
        },
      };
    });
  };

const handleSelectTile = (tile) => {
  setSelectedTile(tile);

  setSurfaces((prev) => {
    const surface = prev[activeSurface];

    if (surface.points.length < 6) {
      return prev;
    }

    return {
      ...prev,
      [activeSurface]: {
        ...surface,
        applied: true,
        tile,
        tileSize,
      },
    };
  });
};

  return (
    <section className="w-full min-h-screen bg-[#F7F7F7] px-4 py-8 md:px-10">

      {/* Heading */}
      <div className="max-w-[1200px] mx-auto mb-8">
        <h2 className="text-2xl md:text-3xl font-semibold text-[#202020]">
          Customize Your Room
        </h2>

        <p className="text-sm md:text-base text-gray-500 mt-2">
          Select your floor or wall, choose a tile and preview your design.
        </p>
      </div>

      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-6">

        {/* Room Preview */}
        <div className="bg-white rounded-xl p-3 md:p-5 shadow-sm">

          {/* Preview Header */}
          <div className="flex flex-wrap justify-between items-center gap-3 mb-4">

            <h3 className="font-semibold text-[#202020]">
              Room Preview
            </h3>

            <div className="flex gap-2">
              {['floor', 'wall'].map((surface) => (
                <button
                  key={surface}
                  type="button"
                  onClick={() => changeSurface(surface)}
                  className={`px-4 py-2 text-sm rounded-md capitalize transition ${
                    activeSurface === surface
                      ? 'bg-black text-white'
                      : 'bg-gray-100 text-black'
                  }`}
                >
                  {surface}
                </button>
              ))}
            </div>
          </div>

          {/* Canvas */}
          <div
            ref={containerRef}
            className="w-full overflow-hidden rounded-lg bg-gray-100"
          >
            <div
              style={{
                width: '100%',
                height: stageHeight,
              }}
            >
              {room ? (
               <Stage
  width={stageWidth}
  height={stageHeight}
  onMouseDown={handleCanvasClick}
  onTouchStart={handleCanvasClick}
>
                  <Layer scaleX={scale} scaleY={scale}>

                    {/* Original Room Image */}
                    {imageLayout && (
                      <KonvaImage
                        image={room}
                        x={imageLayout.x}
                        y={imageLayout.y}
                        width={imageLayout.width}
                        height={imageLayout.height}
                        listening={false}
                      />
                    )}

                    {/* Applied Floor PNG Texture */}
                    {surfaces.floor.applied && (
                      <TilePattern
                        points={surfaces.floor.points}
                        tile={surfaces.floor.tile}
                        tileSize={surfaces.floor.tileSize}
                      />
                    )}

                    {/* Applied Wall PNG Texture */}
                    {surfaces.wall.applied && (
                      <TilePattern
                        points={surfaces.wall.points}
                        tile={surfaces.wall.tile}
                        tileSize={surfaces.wall.tileSize}
                      />
                    )}

                    {/* Current Surface Outline */}
                    {currentSurface.points.length >= 6 && (
                      <Line
                        points={currentSurface.points}
                        closed
                        stroke="#F15A2A"
                        strokeWidth={2}
                        dash={[7, 4]}
                        listening={false}
                      />
                    )}

                    {/* Drawing Preview */}
                    {isDrawing && draftPoints.length >= 2 && (
                      <Line
                        points={draftPoints}
                        stroke="#F15A2A"
                        strokeWidth={2}
                        lineCap="round"
                        lineJoin="round"
                        listening={false}
                      />
                    )}

                    {/* Drawing Points */}
                    {isDrawing &&
                      draftPoints.map((point, index) => {
                        if (index % 2 !== 0) return null;

                        return (
                          <Circle
                            key={index}
                            x={point}
                            y={draftPoints[index + 1]}
                            radius={5}
                            fill="#F15A2A"
                            stroke="white"
                            strokeWidth={2}
                            listening={false}
                          />
                        );
                      })}

                    {/* Editable Polygon Points */}
                    {isEditing &&
                      currentSurface.points.map((point, index) => {
                        if (index % 2 !== 0) return null;

                        return (
                          <Circle
                            key={index}
                            x={point}
                            y={currentSurface.points[index + 1]}
                            radius={7}
                            fill="#F15A2A"
                            stroke="white"
                            strokeWidth={2}
                            draggable
                            onDragMove={(event) =>
                              handlePointDrag(index, event)
                            }
                          />
                        );
                      })}

                  </Layer>
                </Stage>
              ) : (
                <div className="w-full h-full flex items-center justify-center text-sm text-gray-500">
                  {imageStatus === 'failed'
                    ? 'Unable to load room image.'
                    : 'Loading room image...'}
                </div>
              )}
            </div>
          </div>

          {/* Instructions */}
          <p className="text-xs text-gray-500 mt-3">
            {isDrawing
              ? 'Click around the floor or wall boundary to mark its area.'
              : isEditing
                ? 'Drag the orange points to adjust the selected area.'
                : 'Select Floor or Wall, then start drawing your area.'}
          </p>

          {/* Drawing Actions */}
          <div className="flex flex-wrap gap-3 mt-5">

            {!isDrawing ? (
              <button
                type="button"
                onClick={startDrawing}
                className="px-5 py-3 bg-black text-white rounded-md text-sm hover:bg-gray-800 transition"
              >
                Start Drawing
              </button>
            ) : (
              <button
                type="button"
                onClick={finishDrawing}
                className="px-5 py-3 bg-black text-white rounded-md text-sm hover:bg-gray-800 transition"
              >
                Finish Area
              </button>
            )}

            <button
              type="button"
              onClick={startEditing}
              disabled={currentSurface.points.length < 6 || isDrawing}
              className="px-5 py-3 border border-gray-300 rounded-md text-sm hover:bg-gray-100 transition disabled:opacity-40"
            >
              Edit Points
            </button>

            <button
              type="button"
              onClick={applyTile}
              disabled={currentSurface.points.length < 6}
              className="px-5 py-3 bg-[#F15A2A] text-white rounded-md text-sm hover:bg-[#d94c20] transition disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Apply Tile
            </button>

            <button
              type="button"
              onClick={resetSurface}
              className="px-5 py-3 border border-gray-300 rounded-md text-sm hover:bg-gray-100 transition"
            >
              Reset Area
            </button>

          </div>
        </div>

        {/* Tile Selection Panel */}
        <aside className="bg-white rounded-xl p-5 shadow-sm h-fit">

          <h3 className="font-semibold text-lg text-[#202020]">
            Choose Your Tile
          </h3>

          <p className="text-sm text-gray-500 mt-1 mb-5">
            Select a design for the {activeSurface}.
          </p>

          {/* Tile Designs */}
          <div className="grid grid-cols-2 gap-3">

          {tileDesigns.map((tile) => (
  <button
    type="button"
    key={tile.name}
    onClick={() => handleSelectTile(tile)}
    className={`rounded-lg border-2 p-2 text-left transition ${
      selectedTile.name === tile.name
        ? 'border-[#F15A2A]'
        : 'border-gray-200 hover:border-gray-400'
    }`}
  >
    <img
      src={tile.image}
      alt={tile.name}
      className="w-full h-20 rounded-md object-cover"
    />

    <p className="text-xs font-medium mt-2">
      {tile.name}
    </p>
  </button>
))}

          </div>

          {/* Tile Size */}
          <div className="mt-7">

            <div className="flex justify-between items-center mb-3">
              <label className="text-sm font-medium">
                Tile Size
              </label>

              <span className="text-sm text-gray-500">
                {tileSize}px
              </span>
            </div>

            <input
              type="range"
              min="30"
              max="120"
              value={tileSize}
              onChange={(event) =>
                setTileSize(Number(event.target.value))
              }
              className="w-full accent-[#F15A2A]"
            />

          </div>

          {/* Current Selection */}
          <div className="mt-6 p-3 rounded-lg bg-gray-50">
            <p className="text-xs text-gray-500">
              Selected Surface
            </p>

            <p className="text-sm font-semibold capitalize mt-1">
              {activeSurface}
            </p>

            <p className="text-xs text-gray-500 mt-2">
              Selected Tile: {selectedTile.name}
            </p>
          </div>

        </aside>
      </div>
    </section>
  );
};

export default ApplicationCustomizer;
