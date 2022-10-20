import React from 'react';
import PropTypes from 'prop-types';
import Header from '../Components/Header';
import getMusics from '../services/musicsAPI';
import MusicCard from '../Components/MusicCard';

class Album extends React.Component {
  state = { resultMusics: [], isLoadingAlbum: true };

  componentDidMount() {
    this.getAlbumAndMusics();
  }

  getAlbumAndMusics = async () => {
    const { match: { params: { id } } } = this.props;
    const albumAndMusic = await getMusics(id);
    this.setState({ resultMusics: albumAndMusic, isLoadingAlbum: false });
  };

  render() {
    const { resultMusics, isLoadingAlbum } = this.state;

    if (isLoadingAlbum) return <h2>Carregando...</h2>;

    const [album, ...musics] = resultMusics;

    return (
      <div data-testid="page-album">
        <Header />

        <div>
          <img
            src={ album.artworkUrl100 }
            alt={ album.collectionName }
          />
          <h2 data-testid="album-name">{ album.collectionName }</h2>
          <h4 data-testid="artist-name">{ album.artistName }</h4>
        </div>

        { musics.map((item) => (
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

Album.propTypes = {
  id: PropTypes.string,
}.isRequired;

export default Album;
