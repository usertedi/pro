import React from 'react';
import styled from 'styled-components';
import { 
  FaPlay, 
  FaPause, 
  FaStepForward, 
  FaStepBackward, 
  FaRandom,
  FaRedo,
  FaVolumeUp,
  FaDesktop,
  FaList,
  FaExpand
} from 'react-icons/fa';

const PlayerContainer = styled.div`
  height: 90px;
  background: #181818;
  border-top: 1px solid #282828;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 16px;
`;

const LeftSection = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  width: 30%;
`;

const SongInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const AlbumArt = styled.div`
  width: 56px;
  height: 56px;
  background: #282828;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #b3b3b3;
  font-size: 24px;
`;

const SongDetails = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const SongTitle = styled.div`
  color: #fff;
  font-size: 14px;
  font-weight: 500;
`;

const ArtistName = styled.div`
  color: #b3b3b3;
  font-size: 12px;
`;

const CenterSection = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  width: 40%;
`;

const PlaybackControls = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

const ControlButton = styled.button`
  background: transparent;
  border: none;
  color: #b3b3b3;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  
  &:hover {
    color: #fff;
  }
  
  &.play-pause {
    width: 32px;
    height: 32px;
    background: #fff;
    color: #000;
    border-radius: 50%;
    
    &:hover {
      transform: scale(1.1);
    }
  }
  
  svg {
    width: 16px;
    height: 16px;
  }
  
  &.play-pause svg {
    width: 14px;
    height: 14px;
  }
`;

const ProgressContainer = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 8px;
`;

const TimeLabel = styled.div`
  color: #b3b3b3;
  font-size: 12px;
  min-width: 40px;
`;

const ProgressBar = styled.div`
  flex: 1;
  height: 4px;
  background: #4f4f4f;
  border-radius: 2px;
  position: relative;
  cursor: pointer;
  
  &:hover {
    background: #5f5f5f;
  }
`;

const ProgressFill = styled.div`
  height: 100%;
  background: #1DB954;
  border-radius: 2px;
  width: 5%;
  position: relative;
  
  &::after {
    content: '';
    position: absolute;
    right: -4px;
    top: -2px;
    width: 8px;
    height: 8px;
    background: #fff;
    border-radius: 50%;
    opacity: 0;
    transition: opacity 0.2s ease;
  }
  
  ${ProgressBar}:hover &::after {
    opacity: 1;
  }
`;

const RightSection = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  width: 30%;
  justify-content: flex-end;
`;

const VolumeContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 120px;
`;

const VolumeSlider = styled.div`
  flex: 1;
  height: 4px;
  background: #4f4f4f;
  border-radius: 2px;
  position: relative;
  cursor: pointer;
  
  &:hover {
    background: #5f5f5f;
  }
`;

const VolumeFill = styled.div`
  height: 100%;
  background: #1DB954;
  border-radius: 2px;
  width: 70%;
  position: relative;
  
  &::after {
    content: '';
    position: absolute;
    right: -4px;
    top: -2px;
    width: 8px;
    height: 8px;
    background: #fff;
    border-radius: 50%;
    opacity: 0;
    transition: opacity 0.2s ease;
  }
  
  ${VolumeSlider}:hover &::after {
    opacity: 1;
  }
`;

const Player: React.FC = () => {
  return (
    <PlayerContainer>
      <LeftSection>
        <SongInfo>
          <AlbumArt>🎵</AlbumArt>
          <SongDetails>
            <SongTitle>No song playing</SongTitle>
            <ArtistName>Select a song to start</ArtistName>
          </SongDetails>
        </SongInfo>
      </LeftSection>
      
      <CenterSection>
        <PlaybackControls>
          <ControlButton>
            <FaRandom />
          </ControlButton>
          <ControlButton>
            <FaStepBackward />
          </ControlButton>
          <ControlButton className="play-pause">
            <FaPlay />
          </ControlButton>
          <ControlButton>
            <FaStepForward />
          </ControlButton>
          <ControlButton>
            <FaRedo />
          </ControlButton>
        </PlaybackControls>
        
        <ProgressContainer>
          <TimeLabel>0:00</TimeLabel>
          <ProgressBar>
            <ProgressFill />
          </ProgressBar>
          <TimeLabel>0:00</TimeLabel>
        </ProgressContainer>
      </CenterSection>
      
      <RightSection>
        <ControlButton>
          <FaList />
        </ControlButton>
        <ControlButton>
          <FaDesktop />
        </ControlButton>
        <VolumeContainer>
          <ControlButton>
            <FaVolumeUp />
          </ControlButton>
          <VolumeSlider>
            <VolumeFill />
          </VolumeSlider>
        </VolumeContainer>
        <ControlButton>
          <FaExpand />
        </ControlButton>
      </RightSection>
    </PlayerContainer>
  );
};

export default Player; 