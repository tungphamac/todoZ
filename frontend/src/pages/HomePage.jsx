import React, { useEffect, useState } from 'react';
import Header from "@/components/Header";
import StatsAndFilters from "@/components/StatsAndFilters";
import AddTask from "@/components/AddTask";
import { visibleTaskLimit } from '@/lib/data';
import { toast } from "sonner";
import TaskList from '@/components/TaskList';
import TaskListPagination from '@/components/TaskListPagination';
import DateTimeFilter from '@/components/DateTimeFilter';
import Footer from '@/components/Footer';
import api from "@/lib/axios";

const HomePage = () => {
    const [taskBuffer, setTaskBuffer] = useState([]);
    const [activeTaskCount, setActiveTaskCount] = useState(0);
    const [completeTaskCount, setCompleteTaskCount] = useState(0);
    const [filter, setFilter] = useState("all");
    const [dateQuery, setDateQuery] = useState("today");
    const [page, setPage] = useState(1);

    useEffect(() => {
        fetchTasks();
    }, [dateQuery]);

    useEffect(() => {
        setPage(1);
    }, [filter, dateQuery]);

    const fetchTasks = async () => {
        try {
            const res = await api.get(`/tasks?filter=${dateQuery}`);
            setTaskBuffer(res.data.tasks);
            setActiveTaskCount(res.data.activeCount);
            setCompleteTaskCount(res.data.completeCount);
        } catch (error) {
            console.error("Lỗi khi lấy ra danh sách nhiệm vụ: ", error);
            toast.error("Lôi khi lấy ra danh sách nhiệm vụ.")
        }
    };

    const handleTaskChanged = () => {
        fetchTasks();
    };

    const handleNext = () => {
        if (page < totalPages) {
            setPage((prev) => prev + 1);
        }
    };

    const handlePrev = () => {
        if (page > 1) {
            setPage((prev) => prev - 1);
        }
    };

    const handlePageChange = (newPage) => {
        setPage(newPage);
    };

    const filteredTasks = taskBuffer.filter((task) => {
        switch (filter) {
            case "active":
                return task.status === "active";
            case "completed":
                return task.status === "completed";
            default:
                return true;
        }
    });

    const totalPages = Math.max(1, Math.ceil(filteredTasks.length / visibleTaskLimit));

    const visibleTasks = filteredTasks.slice(
        (page - 1) * visibleTaskLimit,
        page * visibleTaskLimit
    );

    useEffect(() => {
        if (page > totalPages) {
            setPage(totalPages);
        }
    }, [page, totalPages]);

    return (
        <div className="min-h-screen w-full bg-[#fefcff] relative">
            <div className="absolute inset-0 z-0"
                style={{
                    backgroundImage: `
                radial-gradient(circle at 30% 70%, rgba(173, 219, 188, 0.35), transparent 60%),
                radial-gradient(circle at 70% 30%, rgba(255, 182, 193, 0.35), transparent 60%)`
                }}>
                <div className="container relative z-10 pt-8 mx-auto">
                    <div className="w-full max-w-2xl p-6 mx-auto space-y-6">

                        <Header />

                        <AddTask handleNewTaskAdded={handleTaskChanged} />

                        <StatsAndFilters
                            filter={filter}
                            setFilter={setFilter}
                            activeTasksCount={activeTaskCount}
                            completedTasksCount={completeTaskCount} />

                        <TaskList
                            filteredTasks={visibleTasks}
                            filter={filter}
                            handleTaskChanged={handleTaskChanged}
                        />

                        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
                            <TaskListPagination
                                handleNext={handleNext}
                                handlePrev={handlePrev}
                                handlePageChange={handlePageChange}
                                page={page}
                                totalPages={totalPages} />

                            <DateTimeFilter
                                dateQuery={dateQuery}
                                setDateQuery={setDateQuery} />
                        </div>

                        <Footer
                            activeTasksCount={activeTaskCount}
                            completedTasksCount={completeTaskCount}
                        />

                    </div>
                </div>
            </div>
        </div>
    );
};

export default HomePage;
