import React from 'react';
import styled from 'styled-components';
import Sidebar from './components/Sidebar';
import TopNavigation from './components/TopNavigation';
import MainContent from './components/MainContent';
import Player from './components/Player';

const AppContainer = styled.div`
  display: flex;
  flex-direction: column;
  height: 100vh;
  background: linear-gradient(180deg, #121212 0%, #000000 100%);
`;

const MainLayout = styled.div`
  display: flex;
  flex: 1;
  overflow: hidden;
`;

const ContentArea = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
`;

function App() {
  return (
    <AppContainer>
      <MainLayout>
        <Sidebar />
        <ContentArea>
          <TopNavigation />
          <MainContent />
        </ContentArea>
      </MainLayout>
      <Player />
    </AppContainer>
  );
}

export default App; 