import React from 'react';
import PropTypes from 'prop-types';
import { addSong } from '../services/favoriteSongsAPI';

class MusicCard extends React.Component {
  state = { favoriteIsLoading: false, favoriteCheck: false };

  addToFavorite = async ({ target }) => {
    const { name, checked } = target;

    this.setState({ [name]: checked, favoriteIsLoading: true });
    await addSong();
    this.setState({ favoriteIsLoading: false });
  };

  render() {
    const { trackName, previewUrl, trackId } = this.props;
    const { favoriteIsLoading, favoriteCheck } = this.state;

    if (favoriteIsLoading) return <h2>Carregando...</h2>;

    return (
      <div>
        <p>{ trackName }</p>

        <audio data-testid="audio-component" src={ previewUrl } controls>
          <track kind="captions" />
          O seu navegador não suporta o elemento
          {' '}
          <code>audio</code>
          .
        </audio>

        <label htmlFor="favoriteCheck">
          Favorita
          <input
            name="favoriteCheck"
            data-testid={ `checkbox-music-${trackId}` }
            type="checkbox"
            checked={ favoriteCheck }
            onChange={ this.addToFavorite }
          />
        </label>
      </div>
    );
  }
}

MusicCard.propTypes = {
  trackName: PropTypes.string,
  previewUrl: PropTypes.string,
  trackId: PropTypes.string,
}.isRequired;

export default MusicCard;
