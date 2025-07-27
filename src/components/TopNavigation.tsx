import React from 'react';
import styled from 'styled-components';
import { 
  FaSearch, 
  FaFolder, 
  FaBell, 
  FaUsers, 
  FaSpotify 
} from 'react-icons/fa';

const TopNavContainer = styled.div`
  height: 64px;
  background: rgba(0, 0, 0, 0.8);
  backdrop-filter: blur(10px);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  border-bottom: 1px solid #282828;
`;

const LeftSection = styled.div`
  display: flex;
  align-items: center;
  gap: 24px;
`;

const Logo = styled.div`
  svg {
    width: 32px;
    height: 32px;
    color: #1DB954;
  }
`;

const SearchContainer = styled.div`
  position: relative;
  flex: 1;
  max-width: 400px;
`;

const SearchInput = styled.input`
  width: 100%;
  height: 40px;
  background: #242424;
  border: none;
  border-radius: 20px;
  padding: 0 48px;
  color: #fff;
  font-size: 14px;
  
  &::placeholder {
    color: #b3b3b3;
  }
  
  &:focus {
    outline: none;
    background: #2a2a2a;
  }
`;

const SearchIcon = styled.div`
  position: absolute;
  left: 16px;
  top: 50%;
  transform: translateY(-50%);
  color: #b3b3b3;
  
  svg {
    width: 16px;
    height: 16px;
  }
`;

const FolderIcon = styled.div`
  position: absolute;
  right: 16px;
  top: 50%;
  transform: translateY(-50%);
  color: #b3b3b3;
  cursor: pointer;
  
  svg {
    width: 16px;
    height: 16px;
  }
  
  &:hover {
    color: #fff;
  }
`;

const RightSection = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

const PremiumButton = styled.button`
  background: #fff;
  color: #000;
  border: none;
  border-radius: 20px;
  padding: 8px 16px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    transform: scale(1.05);
  }
`;

const InstallButton = styled.button`
  background: transparent;
  color: #b3b3b3;
  border: none;
  padding: 8px 16px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    color: #fff;
  }
`;

const IconButton = styled.button`
  background: transparent;
  border: none;
  color: #b3b3b3;
  padding: 8px;
  border-radius: 50%;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    color: #fff;
    background: #282828;
  }
  
  svg {
    width: 18px;
    height: 18px;
  }
`;

const ProfileButton = styled.button`
  background: #535353;
  border: none;
  border-radius: 50%;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    background: #666;
  }
`;

const TopNavigation: React.FC = () => {
  return (
    <TopNavContainer>
      <LeftSection>
        <Logo>
          <FaSpotify />
        </Logo>
        <SearchContainer>
          <SearchIcon>
            <FaSearch />
          </SearchIcon>
          <SearchInput placeholder="What do you want to play?" />
          <FolderIcon>
            <FaFolder />
          </FolderIcon>
        </SearchContainer>
      </LeftSection>
      
      <RightSection>
        <PremiumButton>Explore Premium</PremiumButton>
        <InstallButton>Install App</InstallButton>
        <IconButton>
          <FaBell />
        </IconButton>
        <IconButton>
          <FaUsers />
        </IconButton>
        <ProfileButton>T</ProfileButton>
      </RightSection>
    </TopNavContainer>
  );
};

export default TopNavigation; 