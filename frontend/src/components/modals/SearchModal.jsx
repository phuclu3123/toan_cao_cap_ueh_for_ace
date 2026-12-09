import { useEffect, useId } from 'react';
import { createPortal } from 'react-dom';
import { Search, X } from 'lucide-react';
import useModalFocus from '../../hooks/useModalFocus';
import useExclusiveOverlay,{lockOverlayScroll} from '../../hooks/useExclusiveOverlay';

export default function SearchModal({ showSearch, setShowSearch, searchQuery, setSearchQuery, handleGlobalSearch }) {
  useExclusiveOverlay(showSearch,()=>setShowSearch(false),{kind:'modal'});
  const titleId = useId();
  const panelRef = useModalFocus(showSearch, () => setShowSearch(false));
  useEffect(() => {
    if (!showSearch) return;
    return lockOverlayScroll();
  }, [showSearch]);
  if (!showSearch) return null;

  return createPortal(
    <div className="search-overlay" role="dialog" aria-modal="true" aria-labelledby={titleId} onClick={() => setShowSearch(false)}>
      <form ref={panelRef} tabIndex={-1} className="search-modal glass-panel" onSubmit={handleGlobalSearch} onClick={(event) => event.stopPropagation()}>
        <div className="search-modal-head">
          <h2 id={titleId}>Tìm nhanh học liệu</h2>
          <button type="button" onClick={() => setShowSearch(false)} aria-label="Đóng tìm kiếm">
            <X size={20} />
          </button>
        </div>
        <div className="search-modal-input">
          <Search size={22} />
          <input
            type="search"
            aria-label="Từ khóa tìm học liệu"
            enterKeyHint="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Nhập tên tài liệu, đề thi, chủ đề cần ôn..."
          />
        </div>
        <div className="search-suggestions">
          {['Giới hạn', 'Ma trận', 'Đề cuối kỳ', 'Tài liệu giữa kỳ'].map((item) => (
            <button type="button" key={item} onClick={() => { setSearchQuery(item); panelRef.current?.querySelector('input')?.focus(); }}>
              {item}
            </button>
          ))}
        </div>
      </form>
    </div>, document.body
  );
}
