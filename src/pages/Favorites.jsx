import React from 'react';
import Header from '../Components/Header';
import { getFavoriteSongs } from '../services/favoriteSongsAPI';
import MusicCard from '../Components/MusicCard';

class Favorites extends React.Component {
  state = { favoriteSongs: [], loadingFavoritePage: true };

  componentDidMount() {
    this.favoriteSongsLocal();
  }

  componentDidUpdate() {
    this.favoriteSongsLocal();
  }

  favoriteSongsLocal = async () => {
    const favoriteResults = await getFavoriteSongs();
    this.setState({ favoriteSongs: favoriteResults, loadingFavoritePage: false });
  };

  render() {
    const { favoriteSongs, loadingFavoritePage } = this.state;

    if (loadingFavoritePage) return <h2>Carregando...</h2>;

    return (
      <div data-testid="page-favorites">
        <Header />

        { favoriteSongs.map((item) => (
          <MusicCard
            key={ item.trackId }
            trackName={ item.trackName }
            previewUrl={ item.previewUrl }
            trackId={ item.trackId }
          />
        )) }
      </div>
    );
  }
}

export default Favorites;
