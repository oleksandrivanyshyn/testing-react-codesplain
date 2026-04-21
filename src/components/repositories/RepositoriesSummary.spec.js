import { screen, render } from '@testing-library/react';
import RepositoriesSummary from './RepositoriesSummary';

test('displays info about the repository', () => {
  const repository = {
    language: 'JavaScript',
    stargazers_count: 100,
    forks: 20,
    open_issues: 5,
  };
  render(<RepositoriesSummary repository={repository} />);

  for (const value of Object.values(repository)) {
    const element = screen.getByText(new RegExp(value.toString()));
    expect(element).toBeInTheDocument();
  }
});
