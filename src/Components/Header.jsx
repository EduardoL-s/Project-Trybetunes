import React from 'react';
import { getUser } from '../services/userAPI';

class Header extends React.Component {
  state = {
    userName: '',
    isLoading: true,
  };

  componentDidMount() {
    this.insertUser();
  }

  insertUser = async () => {
    const getuser = await getUser();
    this.setState({ userName: getuser.name, isLoading: false });
  };

  render() {
    const { userName, isLoading } = this.state;

    if (isLoading) return <h4>Carregando...</h4>;

    return (
      <header data-testid="header-component">
        <div><h3>TrybeTunes</h3></div>

        { isLoading ? <h4 data-testid="header-user-name">Carregando...</h4>
          : (
            <h4 data-testid="header-user-name">{ userName }</h4>
          ) }
      </header>
    );
  }
}

export default Header;
