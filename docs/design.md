# Umoja Community: Design Document

## User Stories
1. As a visitor, I want to register so that I can join communities.
2. As a user, I want to view all communities so that I can discover them.
3. As a user, I want to search communities by name so that I can find one quickly.
4. As a user, I want to create a community so that I can bring people together.
5. As a member, I want to post in my community so that I can share updates.
6. As a community admin, I want to remove members so that the community stays safe.

## Roles
Platform level:
- Admin: manages the whole platform
- User: a registered person

Community level:
- Admin: manages one community
- Member: takes part in a community

## Entities
- User: id, name, email, passwordHash, role, createdAt
- Community: id, name, description, type, createdAt
- Membership: id, userId, communityId, role, joinedAt
- Post: id, communityId, authorId, content, createdAt
- Comment: id, postId, authorId, content, createdAt

## API
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/communities?search= | List or search communities |
| GET | /api/communities/:id | Get one community (404 if missing) |
| POST | /api/communities | Create a community |
