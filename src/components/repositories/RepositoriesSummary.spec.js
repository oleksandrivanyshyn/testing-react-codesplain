import { screen, render } from '@testing-library/react';
import RepositoriesSummary from './RepositoriesSummary';

test('displays the primary language of the repository', () => {
  const repository = {
    language: 'JavaScript',
    stargazers_count: 100,
    forks_count: 20,
    open_issues: 5,
  };
  render(<RepositoriesSummary repository={repository} />);

  const languageElement = screen.getByText(/javaScript/i);

  expect(languageElement).toBeInTheDocument();
});
