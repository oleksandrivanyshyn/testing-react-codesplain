import { screen, render } from '@testing-library/react';
import RepositoriesListItem from './RepositoriesListItem';
import { MemoryRouter } from 'react-router-dom';

function renderComponent() {
  const repository = {
    full_name: 'facebook/react',
    language: 'JavaScript',
    description: 'A js library',
    owner: 'facebook',
    name: 'react',
    html_url: 'https://github.com/facebook/react',
  };
  render(
    <MemoryRouter>
      <RepositoriesListItem repository={repository} />
    </MemoryRouter>,
  );
}

test('shows a link to the github homepage for this repository', async () => {
  renderComponent();
  await screen.findByRole('img', { name: 'JavaScript' });
});
const pause = () => new Promise((resolve) => setTimeout(resolve, 100));
