import { ChevronRightIcon, TagIcon } from '@heroicons/react/24/outline';
import StatusBadge from '../shared/StatusBadge';

function buildTree(categories) {
  const map = {};
  const roots = [];
  categories.forEach((cat) => (map[cat.id] = { ...cat, children: [] }));
  categories.forEach((cat) => {
    if (cat.parentCategoryId && map[cat.parentCategoryId]) {
      map[cat.parentCategoryId].children.push(map[cat.id]);
    } else {
      roots.push(map[cat.id]);
    }
  });
  return roots;
}

function TreeNode({ node, depth = 0, onSelect, selectedId }) {
  const hasChildren = node.children?.length > 0;
  const isSelected = selectedId === node.id;

  return (
    <div>
      <button
        onClick={() => onSelect(isSelected ? null : node.id)}
        className={`flex items-center gap-2 w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
          isSelected ? 'bg-primary-50 text-primary-700 font-medium' : 'text-gray-700 hover:bg-gray-50'
        }`}
        style={{ paddingLeft: `${depth * 16 + 12}px` }}
      >
        {hasChildren ? (
          <ChevronRightIcon className="h-3.5 w-3.5 text-gray-400 flex-shrink-0" />
        ) : (
          <TagIcon className="h-3.5 w-3.5 text-gray-300 flex-shrink-0" />
        )}
        <span className="flex-1 truncate">{node.name}</span>
        <StatusBadge isActive={node.isActive} />
      </button>
      {hasChildren &&
        node.children
          .sort((a, b) => a.sortOrder - b.sortOrder)
          .map((child) => (
            <TreeNode
              key={child.id}
              node={child}
              depth={depth + 1}
              onSelect={onSelect}
              selectedId={selectedId}
            />
          ))}
    </div>
  );
}

export default function CategoryTree({ categories, selectedId, onSelect }) {
  if (!categories?.length) return null;
  const tree = buildTree(categories);

  return (
    <div className="space-y-0.5">
      <button
        onClick={() => onSelect(null)}
        className={`flex items-center gap-2 w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
          !selectedId ? 'bg-primary-50 text-primary-700 font-medium' : 'text-gray-700 hover:bg-gray-50'
        }`}
      >
        All Categories
      </button>
      {tree
        .sort((a, b) => a.sortOrder - b.sortOrder)
        .map((node) => (
          <TreeNode key={node.id} node={node} onSelect={onSelect} selectedId={selectedId} />
        ))}
    </div>
  );
}
