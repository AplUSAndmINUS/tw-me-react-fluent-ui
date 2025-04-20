// delete portfolio post using the passed-in id to the API
export const dropPortfolioPost = async (id: string) => {
  const response = await fetch(`/api/portfolio/${id}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    throw new Error('Failed to delete portfolio post');
  }

  return response.json();
};

// fetch portfolio posts from the API
export const fetchPortfolioPosts = async () => {
  const response = await fetch('/api/portfolio');
  if (!response.ok) {
    throw new Error('Failed to fetch portfolio posts');
  }

  return response.json();
};

// update an existing portfolio post API
export const patchPortfolioPost = async (data: any) => {
  const response = await fetch(`/api/portfolio/${data.id}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error('Failed to update portfolio post');
  }

  return response.json();
};

// post a new portfolio post using create-content/portfolio/portfolio.tsx
export const putPortfolioPost = async (data: any) => {
  // Check for duplicates based on the title
  const duplicateCheckResponse = await fetch(
    `/api/portfolio?title=${encodeURIComponent(data.title)}`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    }
  );

  if (!duplicateCheckResponse.ok) {
    throw new Error('Failed to check for duplicate portfolio post');
  }

  const existingPosts = await duplicateCheckResponse.json();
  if (existingPosts.length > 0) {
    throw new Error('A portfolio post with the same title already exists');
  }

  // Proceed with the PUT request
  const response = await fetch('/api/portfolio', {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error('Failed to put portfolio post');
  }

  return response.json();
};
