import React from 'react';
import styled from 'styled-components';
import { 
  FaHome, 
  FaSearch, 
  FaBook, 
  FaPlus, 
  FaHeart,
  FaSpotify
} from 'react-icons/fa';

const SidebarContainer = styled.div`
  width: 240px;
  background: #000000;
  padding: 24px 12px;
  display: flex;
  flex-direction: column;
  border-right: 1px solid #282828;
`;

const Logo = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 32px;
  padding: 0 12px;
  
  svg {
    width: 32px;
    height: 32px;
    color: #1DB954;
  }
`;

const NavigationSection = styled.div`
  margin-bottom: 24px;
`;

const NavItem = styled.div`
  display: flex;
  align-items: center;
  padding: 12px;
  margin: 4px 0;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.2s ease;
  color: #b3b3b3;
  
  &:hover {
    color: #fff;
    background: #282828;
  }
  
  svg {
    width: 20px;
    height: 20px;
    margin-right: 16px;
  }
`;

const Divider = styled.div`
  height: 1px;
  background: #282828;
  margin: 8px 0;
`;

const PlaylistSection = styled.div`
  flex: 1;
  overflow-y: auto;
`;

const PlaylistItem = styled.div`
  display: flex;
  align-items: center;
  padding: 8px 12px;
  margin: 2px 0;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.2s ease;
  color: #b3b3b3;
  font-size: 14px;
  
  &:hover {
    color: #fff;
    background: #282828;
  }
`;

const PlaylistIcon = styled.div`
  width: 28px;
  height: 28px;
  border-radius: 4px;
  margin-right: 12px;
  background: linear-gradient(135deg, #450af5, #c4efd9);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: bold;
`;

const Sidebar: React.FC = () => {
  const playlists = [
    { id: 1, name: 'Daily Mix 1', color: '#1DB954' },
    { id: 2, name: 'Daily Mix 2', color: '#FF6B6B' },
    { id: 3, name: 'Discover Weekly', color: '#4ECDC4' },
    { id: 4, name: 'Release Radar', color: '#45B7D1' },
    { id: 5, name: 'Liked Songs', color: '#FFA726' },
    { id: 6, name: 'Chill Vibes', color: '#AB47BC' },
  ];

  return (
    <SidebarContainer>
      <Logo>
        <FaSpotify />
      </Logo>
      
      <NavigationSection>
        <NavItem>
          <FaHome />
          Home
        </NavItem>
        <NavItem>
          <FaSearch />
          Search
        </NavItem>
        <NavItem>
          <FaBook />
          Your Library
        </NavItem>
      </NavigationSection>
      
      <Divider />
      
      <NavigationSection>
        <NavItem>
          <FaPlus />
          Create Playlist
        </NavItem>
        <NavItem>
          <FaHeart />
          Liked Songs
        </NavItem>
      </NavigationSection>
      
      <Divider />
      
      <PlaylistSection>
        {playlists.map((playlist) => (
          <PlaylistItem key={playlist.id}>
            <PlaylistIcon style={{ background: playlist.color }}>
              {playlist.name.charAt(0)}
            </PlaylistIcon>
            {playlist.name}
          </PlaylistItem>
        ))}
      </PlaylistSection>
    </SidebarContainer>
  );
};

export default Sidebar; 