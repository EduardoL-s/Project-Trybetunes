import React from 'react';
import { Link } from 'react-router-dom';
import { getUser } from '../services/userAPI';

class Header extends React.Component {
  state = {
    userName: '',
    loadingHeader: true,
  };

  componentDidMount() {
    this.insertUser();
  }

  insertUser = async () => {
    const getuser = await getUser();
    this.setState({ userName: getuser.name, loadingHeader: false });
  };

  render() {
    const { userName, loadingHeader } = this.state;

    if (loadingHeader) return <h4>Carregando...</h4>;

    return (
      <header data-testid="header-component">
        <h3>TrybeTunes</h3>

        <h4 data-testid="header-user-name">{ userName }</h4>

        <Link to="/search" data-testid="link-to-search">Pesquisar</Link>
        <Link to="/favorites" data-testid="link-to-favorites">Favoritos</Link>
        <Link to="/profile" data-testid="link-to-profile">Perfil</Link>
      </header>
    );
  }
}

export default Header;
